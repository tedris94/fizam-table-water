import type { MigrateUpArgs } from '@payloadcms/db-sqlite'

function errorText(error: unknown): string {
  const parts: string[] = []
  let current: unknown = error
  for (let depth = 0; current && depth < 6; depth++) {
    if (current instanceof Error) {
      parts.push(current.message)
      current = (current as Error & { cause?: unknown }).cause
      continue
    }
    if (typeof current === 'object' && current !== null) {
      const obj = current as { message?: unknown; cause?: unknown; code?: unknown }
      if (obj.message != null) parts.push(String(obj.message))
      if (obj.code != null) parts.push(String(obj.code))
      current = obj.cause
      continue
    }
    parts.push(String(current))
    break
  }
  return parts.join('\n')
}

/** Ignore duplicate table/index/column errors from overlapping historical migrations. */
export async function runIgnoreDup(
  db: MigrateUpArgs['db'],
  statement: Parameters<MigrateUpArgs['db']['run']>[0],
): Promise<void> {
  try {
    await db.run(statement)
  } catch (error: unknown) {
    const message = errorText(error)
    if (/already exists|duplicate column/i.test(message)) {
      console.warn('[migrate] skipped duplicate schema change:', message.split('\n')[0]?.slice(0, 160))
      return
    }
    throw error
  }
}
