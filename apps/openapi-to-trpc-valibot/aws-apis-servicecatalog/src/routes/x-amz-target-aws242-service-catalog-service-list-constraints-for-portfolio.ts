import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AcceptLanguageSchema,
  IdSchema,
  ListConstraintsForPortfolioOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceListConstraintsForPortfolioRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceListConstraintsForPortfolio: t.procedure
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
        PortfolioId: v.intersect([
          IdSchema,
          v.pipe(v.any(), v.description('The portfolio identifier.')),
        ]),
        ProductId: v.optional(
          v.intersect([IdSchema, v.pipe(v.any(), v.description('The product identifier.'))]),
        ),
      }),
    )
    .output(ListConstraintsForPortfolioOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
