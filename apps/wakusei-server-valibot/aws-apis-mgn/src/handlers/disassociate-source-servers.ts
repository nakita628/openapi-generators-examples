import { os } from '@orpc/server'
import * as v from 'valibot'
import { DisassociateSourceServersResponseSchema, SourceServerIDSchema } from '../components'

export const postDisassociateSourceServers = os
  .route({
    method: 'POST',
    path: '/DisassociateSourceServers',
    description: 'Disassociate source servers from application.',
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
  .output(DisassociateSourceServersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
