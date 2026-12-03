import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  MicrosoftGraphSubscribedSkuCollectionResponseSchema,
  MicrosoftGraphSubscribedSkuSchema,
} from '../components'

const t = initTRPC.create()

export const subscribedSkusRouter = t.router({
  getSubscribedSkus: t.procedure
    .input(
      v.partial(
        v.object({
          $search: v.string(),
          $orderby: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
                'id',
                'appliesTo',
                'capabilityStatus',
                'consumedUnits',
                'prepaidUnits',
                'servicePlans',
                'skuId',
                'skuPartNumber',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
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
      v.object({
        'subscribedSku-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'appliesTo',
                'capabilityStatus',
                'consumedUnits',
                'prepaidUnits',
                'servicePlans',
                'skuId',
                'skuPartNumber',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphSubscribedSkuSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSubscribedSkusSubscribedSkuId: t.procedure
    .input(v.object({ 'subscribedSku-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSubscribedSkusSubscribedSkuId: t.procedure
    .input(v.object({ 'subscribedSku-id': v.string(), body: MicrosoftGraphSubscribedSkuSchema }))
    .output(MicrosoftGraphSubscribedSkuSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
