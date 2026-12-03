import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListStandardsControlAssociationsResponseSchema } from '../components'

const t = initTRPC.create()

export const associationsSecurityControlIdRouter = t.router({
  getAssociationsSecurityControlId: t.procedure
    .input(
      z.object({
        SecurityControlId: z.string().regex(/.*\S.*/),
        NextToken: z.string().exactOptional(),
        MaxResults: z.int().min(1).max(100).exactOptional(),
      }),
    )
    .output(ListStandardsControlAssociationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
