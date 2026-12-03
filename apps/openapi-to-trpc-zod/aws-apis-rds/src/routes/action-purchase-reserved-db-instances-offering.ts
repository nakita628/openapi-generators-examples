import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const ActionPurchaseReservedDBInstancesOfferingRouter = t.router({
  getActionPurchaseReservedDBInstancesOffering: t.procedure
    .input(
      z.object({
        ReservedDBInstancesOfferingId: z.string(),
        ReservedDBInstanceId: z.string().exactOptional(),
        DBInstanceCount: z.int().exactOptional(),
        Tags: z
          .array(z.intersection(TagSchema, z.any()))
          .meta({
            description:
              'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
          })
          .exactOptional(),
        Action: z.literal('PurchaseReservedDBInstancesOffering'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionPurchaseReservedDBInstancesOffering: t.procedure
    .input(
      z.object({
        Action: z.literal('PurchaseReservedDBInstancesOffering'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
