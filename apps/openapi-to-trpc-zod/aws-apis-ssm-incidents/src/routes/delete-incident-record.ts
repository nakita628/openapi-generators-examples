import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DeleteIncidentRecordOutputSchema } from '../components'

const t = initTRPC.create()

export const deleteIncidentRecordRouter = t.router({
  postDeleteIncidentRecord: t.procedure
    .input(
      z.object({
        arn: z
          .string()
          .regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
          .min(0)
          .max(1000)
          .meta({
            description: 'The Amazon Resource Name (ARN) of the incident record you are deleting.',
          }),
      }),
    )
    .output(DeleteIncidentRecordOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
