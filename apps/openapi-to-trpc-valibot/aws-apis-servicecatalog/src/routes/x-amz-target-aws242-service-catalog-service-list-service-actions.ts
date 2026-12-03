import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AcceptLanguageSchema, ListServiceActionsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceListServiceActionsRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceListServiceActions: t.procedure
    .input(
      v.partial(
        v.object({
          PageSize: v.string(),
          PageToken: v.string(),
          AcceptLanguage: v.intersect([
            AcceptLanguageSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListServiceActionsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
