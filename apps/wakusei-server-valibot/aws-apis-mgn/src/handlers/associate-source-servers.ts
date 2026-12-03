import { os } from '@orpc/server'
import * as v from 'valibot'
import { AssociateSourceServersResponseSchema, SourceServerIDSchema } from '../components'

export const postAssociateSourceServers = os
  .route({
    method: 'POST',
    path: '/AssociateSourceServers',
    description: 'Associate source servers to application.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      applicationID: v.pipe(
        v.pipe(v.string(), v.regex(/^app-[0-9a-zA-Z]{17}$/), v.codePoints(21)),
        v.description('Application ID.'),
      ),
      sourceServerIDs: v.pipe(
        v.pipe(v.array(SourceServerIDSchema), v.minLength(1), v.maxLength(50)),
        v.description('Source server IDs list.'),
      ),
    }),
  )
  .output(AssociateSourceServersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
