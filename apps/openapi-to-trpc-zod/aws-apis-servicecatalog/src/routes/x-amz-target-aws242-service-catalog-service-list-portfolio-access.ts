import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AcceptLanguageSchema, IdSchema, ListPortfolioAccessOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceListPortfolioAccessRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceListPortfolioAccess: t.procedure
    .input(
      z.object({
        PageSize: z.string().exactOptional(),
        PageToken: z.string().exactOptional(),
        AcceptLanguage: z
          .intersection(
            AcceptLanguageSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
              }),
          )
          .exactOptional(),
        PortfolioId: z.intersection(
          IdSchema,
          z.any().meta({ description: 'The portfolio identifier.' }),
        ),
        OrganizationParentId: z
          .intersection(
            IdSchema,
            z
              .any()
              .meta({
                description:
                  'The ID of an organization node the portfolio is shared with. All children of this node with an inherited portfolio share will be returned.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListPortfolioAccessOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
