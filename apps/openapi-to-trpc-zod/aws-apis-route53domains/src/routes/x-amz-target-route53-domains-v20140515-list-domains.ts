import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  FilterConditionsSchema,
  ListDomainsResponseSchema,
  SortConditionSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53DomainsV20140515ListDomainsRouter = t.router({
  postXAmzTargetRoute53DomainsV20140515ListDomains: t.procedure
    .input(
      z.object({
        MaxItems: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        FilterConditions: z
          .intersection(
            FilterConditionsSchema,
            z
              .any()
              .meta({
                description:
                  'A complex type that contains information about the filters applied during the <code>ListDomains</code> request. The filter conditions can include domain name and domain expiration.',
              }),
          )
          .exactOptional(),
        SortCondition: z
          .intersection(
            SortConditionSchema,
            z
              .any()
              .meta({
                description:
                  'A complex type that contains information about the requested ordering of domains in the returned list.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListDomainsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
