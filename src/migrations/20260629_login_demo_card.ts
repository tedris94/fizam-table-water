import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-sqlite'
import { runIgnoreDup } from '../lib/migrateIgnoreDup'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await runIgnoreDup(db, sql`ALTER TABLE \`site_settings\` ADD \`show_login_demo_card\` integer DEFAULT true;`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.run(sql`ALTER TABLE \`site_settings\` DROP COLUMN \`show_login_demo_card\`;`)
}
