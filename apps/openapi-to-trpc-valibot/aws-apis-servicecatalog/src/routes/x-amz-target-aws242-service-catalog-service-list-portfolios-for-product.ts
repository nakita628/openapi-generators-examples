import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AcceptLanguageSchema, IdSchema, ListPortfoliosForProductOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceListPortfoliosForProductRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceListPortfoliosForProduct: t.procedure
    .input(
      v.object({
        PageSize: v.optional(v.string()),
        PageToken: v.optional(v.string()),
        AcceptLanguage: v.optional(
          v.intersect([
            AcceptLanguageSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
              ),
            ),
          ]),
        ),
        ProductId: v.intersect([
          IdSchema,
          v.pipe(v.any(), v.description('The product identifier.')),
        ]),
      }),
    )
    .output(ListPortfoliosForProductOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
