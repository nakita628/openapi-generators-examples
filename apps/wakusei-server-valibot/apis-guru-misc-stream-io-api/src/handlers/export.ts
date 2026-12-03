import { os } from '@orpc/server'
import { ExportUsersRequestSchema, ExportUsersResponseSchema } from '../components'

export const postExportUsers = os
  .route({
    method: 'POST',
    path: '/export/users',
    tags: ['Users'],
    summary: 'Export users',
    description: 'Exports user profile, reactions and messages for list of given users',
    successStatus: 201,
    successDescription: 'Successful response',
  })
  .input(ExportUsersRequestSchema)
  .output(ExportUsersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
