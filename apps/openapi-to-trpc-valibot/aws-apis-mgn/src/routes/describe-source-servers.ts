import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  BooleanSchema,
  DescribeSourceServersRequestApplicationIDsSchema,
  DescribeSourceServersRequestFiltersIDsSchema,
  DescribeSourceServersResponseSchema,
  LifeCycleStatesSchema,
  ReplicationTypesSchema,
} from '../components'

const t = initTRPC.create()

export const DescribeSourceServersRouter = t.router({
  postDescribeSourceServers: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.string(),
          nextToken: v.string(),
          filters: v.pipe(
            v.partial(
              v.object({
                applicationIDs: v.intersect([
                  DescribeSourceServersRequestApplicationIDsSchema,
                  v.pipe(
                    v.any(),
                    v.description('Request to filter Source Servers list by application IDs.'),
                  ),
                ]),
                isArchived: v.intersect([
                  BooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description('Request to filter Source Servers list by archived.'),
                  ),
                ]),
                lifeCycleStates: v.intersect([
                  LifeCycleStatesSchema,
                  v.pipe(
                    v.any(),
                    v.description('Request to filter Source Servers list by life cycle states.'),
                  ),
                ]),
                replicationTypes: v.intersect([
                  ReplicationTypesSchema,
                  v.pipe(
                    v.any(),
                    v.description('Request to filter Source Servers list by replication type.'),
                  ),
                ]),
                sourceServerIDs: v.intersect([
                  DescribeSourceServersRequestFiltersIDsSchema,
                  v.pipe(
                    v.any(),
                    v.description('Request to filter Source Servers list by Source Server ID.'),
                  ),
                ]),
              }),
            ),
            v.description('Request to filter Source Servers list.'),
          ),
        }),
      ),
    )
    .output(DescribeSourceServersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
