import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AcceptLanguageSchema, IdSchema, ListPortfolioAccessOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceListPortfolioAccessRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceListPortfolioAccess: t.procedure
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
        OrganizationParentId: v.optional(
          v.intersect([
            IdSchema,
            v.pipe(
              v.any(),
              v.description(
                'The ID of an organization node the portfolio is shared with. All children of this node with an inherited portfolio share will be returned.',
              ),
            ),
          ]),
        ),
      }),
    )
    .output(ListPortfolioAccessOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
