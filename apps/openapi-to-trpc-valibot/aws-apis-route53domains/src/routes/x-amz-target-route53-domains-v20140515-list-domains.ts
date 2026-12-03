import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  FilterConditionsSchema,
  ListDomainsResponseSchema,
  SortConditionSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53DomainsV20140515ListDomainsRouter = t.router({
  postXAmzTargetRoute53DomainsV20140515ListDomains: t.procedure
    .input(
      v.partial(
        v.object({
          MaxItems: v.string(),
          Marker: v.string(),
          FilterConditions: v.intersect([
            FilterConditionsSchema,
            v.pipe(
              v.any(),
              v.description(
                'A complex type that contains information about the filters applied during the <code>ListDomains</code> request. The filter conditions can include domain name and domain expiration.',
              ),
            ),
          ]),
          SortCondition: v.intersect([
            SortConditionSchema,
            v.pipe(
              v.any(),
              v.description(
                'A complex type that contains information about the requested ordering of domains in the returned list.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListDomainsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
