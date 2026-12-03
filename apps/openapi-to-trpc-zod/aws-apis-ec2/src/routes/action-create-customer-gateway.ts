import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateCustomerGatewayRouter = t.router({
  getActionCreateCustomerGateway: t.procedure
    .input(
      z.object({
        BgpAsn: z.int().exactOptional(),
        PublicIp: z.string().exactOptional(),
        CertificateArn: z.string().exactOptional(),
        Type: z.literal('ipsec.1'),
        TagSpecification: z.array(z.intersection(TagSpecificationSchema, z.any())).exactOptional(),
        DeviceName: z.string().exactOptional(),
        IpAddress: z.string().exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('CreateCustomerGateway'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateCustomerGateway: t.procedure
    .input(
      z.object({ Action: z.literal('CreateCustomerGateway'), Version: z.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
