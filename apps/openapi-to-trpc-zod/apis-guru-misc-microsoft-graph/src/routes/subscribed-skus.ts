import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  MicrosoftGraphSubscribedSkuCollectionResponseSchema,
  MicrosoftGraphSubscribedSkuSchema,
} from '../components'

const t = initTRPC.create()

export const subscribedSkusRouter = t.router({
  getSubscribedSkus: t.procedure
    .input(
      z.object({
        $search: z.string().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'appliesTo',
              'appliesTo desc',
              'capabilityStatus',
              'capabilityStatus desc',
              'consumedUnits',
              'consumedUnits desc',
              'prepaidUnits',
              'prepaidUnits desc',
              'servicePlans',
              'servicePlans desc',
              'skuId',
              'skuId desc',
              'skuPartNumber',
              'skuPartNumber desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'appliesTo',
              'capabilityStatus',
              'consumedUnits',
              'prepaidUnits',
              'servicePlans',
              'skuId',
              'skuPartNumber',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphSubscribedSkuCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscribedSkus: t.procedure
    .input(MicrosoftGraphSubscribedSkuSchema)
    .output(MicrosoftGraphSubscribedSkuSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscribedSkusSubscribedSkuId: t.procedure
    .input(
      z.object({
        'subscribedSku-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'appliesTo',
              'capabilityStatus',
              'consumedUnits',
              'prepaidUnits',
              'servicePlans',
              'skuId',
              'skuPartNumber',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphSubscribedSkuSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSubscribedSkusSubscribedSkuId: t.procedure
    .input(z.object({ 'subscribedSku-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSubscribedSkusSubscribedSkuId: t.procedure
    .input(z.object({ 'subscribedSku-id': z.string(), body: MicrosoftGraphSubscribedSkuSchema }))
    .output(MicrosoftGraphSubscribedSkuSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
