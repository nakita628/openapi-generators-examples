import { os } from '@orpc/server'
import { ImportTerminologyRequestSchema, ImportTerminologyResponseSchema } from '../components'

export const postXAmzTargetAWSShineFrontendService20170701ImportTerminology = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSShineFrontendService_20170701.ImportTerminology',
    description:
      '<p>Creates or updates a custom terminology, depending on whether one already exists for the given terminology name. Importing a terminology with the same name as an existing one will merge the terminologies based on the chosen merge strategy. The only supported merge strategy is OVERWRITE, where the imported terminology overwrites the existing terminology of the same name.</p> <p>If you import a terminology that overwrites an existing one, the new terminology takes up to 10 minutes to fully propagate. After that, translations have access to the new terminology.</p>',
    successDescription: 'Success',
  })
  .input(ImportTerminologyRequestSchema)
  .output(ImportTerminologyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
