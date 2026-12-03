import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AcceptLanguageSchema,
  IdSchema,
  ListConstraintsForPortfolioOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceListConstraintsForPortfolioRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceListConstraintsForPortfolio: t.procedure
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
        ProductId: z
          .intersection(IdSchema, z.any().meta({ description: 'The product identifier.' }))
          .exactOptional(),
      }),
    )
    .output(ListConstraintsForPortfolioOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
