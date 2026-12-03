import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  MicrosoftGraphSubscribedSkuCollectionResponseSchema,
  MicrosoftGraphSubscribedSkuSchema,
} from '../components'

const t = initTRPC.create()

export const subscribedSkusRouter = t.router({
  getSubscribedSkus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $search: Schema.optionalKey(Schema.String),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'appliesTo',
                'capabilityStatus',
                'consumedUnits',
                'prepaidUnits',
                'servicePlans',
                'skuId',
                'skuPartNumber',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSubscribedSkuCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscribedSkus: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphSubscribedSkuSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSubscribedSkuSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscribedSkusSubscribedSkuId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'subscribedSku-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'appliesTo',
                'capabilityStatus',
                'consumedUnits',
                'prepaidUnits',
                'servicePlans',
                'skuId',
                'skuPartNumber',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSubscribedSkuSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSubscribedSkusSubscribedSkuId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'subscribedSku-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSubscribedSkusSubscribedSkuId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'subscribedSku-id': Schema.String,
          body: MicrosoftGraphSubscribedSkuSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSubscribedSkuSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
