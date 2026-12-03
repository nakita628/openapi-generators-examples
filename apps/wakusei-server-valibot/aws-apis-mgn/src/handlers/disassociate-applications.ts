import { os } from '@orpc/server'
import * as v from 'valibot'
import { ApplicationIDSchema, DisassociateApplicationsResponseSchema } from '../components'

export const postDisassociateApplications = os
  .route({
    method: 'POST',
    path: '/DisassociateApplications',
    description: 'Disassociate applications from wave.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      applicationIDs: v.pipe(
        v.pipe(v.array(ApplicationIDSchema), v.minLength(1), v.maxLength(50)),
        v.description('Application IDs list.'),
      ),
      waveID: v.pipe(
        v.pipe(v.string(), v.regex(/^wave-[0-9a-zA-Z]{17}$/), v.codePoints(22)),
        v.description('Wave ID.'),
      ),
    }),
  )
  .output(DisassociateApplicationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
