import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { InstanceCreditSpecificationRequestSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyInstanceCreditSpecificationRouter = t.router({
  getActionModifyInstanceCreditSpecification: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        ClientToken: z.string().exactOptional(),
        InstanceCreditSpecification: z.array(
          z.intersection(InstanceCreditSpecificationRequestSchema, z.any()),
        ),
        Action: z.literal('ModifyInstanceCreditSpecification'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyInstanceCreditSpecification: t.procedure
    .input(
      z.object({
        Action: z.literal('ModifyInstanceCreditSpecification'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
