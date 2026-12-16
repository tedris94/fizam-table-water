import type { MigrateUpArgs } from '@payloadcms/db-sqlite'

/** Ignore duplicate table/index/column errors from overlapping historical migrations. */
export async function runIgnoreDup(
  db: MigrateUpArgs['db'],
  statement: Parameters<MigrateUpArgs['db']['run']>[0],
): Promise<void> {
  try {
    await db.run(statement)
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : String(error)
    if (/already exists|duplicate column/i.test(message)) return
    throw error
  }
}
