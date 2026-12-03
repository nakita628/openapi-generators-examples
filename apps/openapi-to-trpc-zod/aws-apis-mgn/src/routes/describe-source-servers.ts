import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        filters: z
          .object({
            applicationIDs: z
              .intersection(
                DescribeSourceServersRequestApplicationIDsSchema,
                z
                  .any()
                  .meta({
                    description: 'Request to filter Source Servers list by application IDs.',
                  }),
              )
              .exactOptional(),
            isArchived: z
              .intersection(
                BooleanSchema,
                z.any().meta({ description: 'Request to filter Source Servers list by archived.' }),
              )
              .exactOptional(),
            lifeCycleStates: z
              .intersection(
                LifeCycleStatesSchema,
                z
                  .any()
                  .meta({
                    description: 'Request to filter Source Servers list by life cycle states.',
                  }),
              )
              .exactOptional(),
            replicationTypes: z
              .intersection(
                ReplicationTypesSchema,
                z
                  .any()
                  .meta({
                    description: 'Request to filter Source Servers list by replication type.',
                  }),
              )
              .exactOptional(),
            sourceServerIDs: z
              .intersection(
                DescribeSourceServersRequestFiltersIDsSchema,
                z
                  .any()
                  .meta({
                    description: 'Request to filter Source Servers list by Source Server ID.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Request to filter Source Servers list.' })
          .exactOptional(),
      }),
    )
    .output(DescribeSourceServersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
