import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CustomKeyStoreIdTypeSchema,
  CustomKeyStoreNameTypeSchema,
  DescribeCustomKeyStoresResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceDescribeCustomKeyStoresRouter = t.router({
  postXAmzTargetTrentServiceDescribeCustomKeyStores: t.procedure
    .input(
      v.partial(
        v.object({
          Limit: v.string(),
          Marker: v.string(),
          CustomKeyStoreId: v.intersect([
            CustomKeyStoreIdTypeSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>Gets only information about the specified custom key store. Enter the key store ID.</p> <p>By default, this operation gets information about all custom key stores in the account and Region. To limit the output to a particular custom key store, provide either the <code>CustomKeyStoreId</code> or <code>CustomKeyStoreName</code> parameter, but not both.</p>',
              ),
            ),
          ]),
          CustomKeyStoreName: v.intersect([
            CustomKeyStoreNameTypeSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>Gets only information about the specified custom key store. Enter the friendly name of the custom key store.</p> <p>By default, this operation gets information about all custom key stores in the account and Region. To limit the output to a particular custom key store, provide either the <code>CustomKeyStoreId</code> or <code>CustomKeyStoreName</code> parameter, but not both.</p>',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(DescribeCustomKeyStoresResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
