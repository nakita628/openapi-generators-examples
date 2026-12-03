import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DeleteIncidentRecordOutputSchema } from '../components'

const t = initTRPC.create()

export const deleteIncidentRecordRouter = t.router({
  postDeleteIncidentRecord: t.procedure
    .input(
      v.object({
        arn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/),
            v.minCodePoints(0),
            v.maxCodePoints(1000),
          ),
          v.description('The Amazon Resource Name (ARN) of the incident record you are deleting.'),
        ),
      }),
    )
    .output(DeleteIncidentRecordOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
