import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { MembershipSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const userMembershipsUpdateRouter = t.router({
  postUserMembershipsUpdate: t.procedure
    .input(
      z.object({
        id: z.uuid().meta({ description: 'Unique identifier for the membership.' }),
        index: z
          .string()
          .meta({ description: 'The fractional index to move the document to in the sidebar.' }),
      }),
    )
    .output(
      z.object({
        data: MembershipSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
