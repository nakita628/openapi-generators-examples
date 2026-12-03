import { initTRPC } from '@trpc/server'
import { EmployerRouter } from './employer'
import { EmployersRouter } from './employers'
import { HealthcheckRouter } from './healthcheck'
import { JobsRouter } from './jobs'
import { JournalInstructionRouter } from './journal-instruction'
import { JournalInstructionsRouter } from './journal-instructions'
import { PermissionRouter } from './permission'
import { PermissionsRouter } from './permissions'
import { QueryRouter } from './query'
import { ReferenceDataRouter } from './reference-data'
import { ReportRouter } from './report'
import { ReportsRouter } from './reports'
import { SchemasRouter } from './schemas'
import { SecretRouter } from './secret'
import { SecretsRouter } from './secrets'
import { TemplateRouter } from './template'
import { TemplatesRouter } from './templates'
import { TransformRouter } from './transform'
import { TransformsRouter } from './transforms'
import { UserRouter } from './user'
import { UsersRouter } from './users'

const t = initTRPC.create()

export const appRouter = t.router({
  Employer: EmployerRouter,
  Employers: EmployersRouter,
  Healthcheck: HealthcheckRouter,
  Jobs: JobsRouter,
  JournalInstruction: JournalInstructionRouter,
  JournalInstructions: JournalInstructionsRouter,
  Permission: PermissionRouter,
  Permissions: PermissionsRouter,
  Query: QueryRouter,
  ReferenceData: ReferenceDataRouter,
  Report: ReportRouter,
  Reports: ReportsRouter,
  Schemas: SchemasRouter,
  Secret: SecretRouter,
  Secrets: SecretsRouter,
  Template: TemplateRouter,
  Templates: TemplatesRouter,
  Transform: TransformRouter,
  Transforms: TransformsRouter,
  User: UserRouter,
  Users: UsersRouter,
})
