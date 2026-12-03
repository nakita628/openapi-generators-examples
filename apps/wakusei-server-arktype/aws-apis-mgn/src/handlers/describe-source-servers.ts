import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  BooleanSchema,
  DescribeSourceServersRequestApplicationIDsSchema,
  DescribeSourceServersRequestFiltersIDsSchema,
  DescribeSourceServersResponseSchema,
  LifeCycleStatesSchema,
  ReplicationTypesSchema,
} from '../components'

export const postDescribeSourceServers = os
  .route({
    method: 'POST',
    path: '/DescribeSourceServers',
    description: 'Retrieves all SourceServers or multiple SourceServers by ID.',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      'filters?': type({
        'applicationIDs?': type(DescribeSourceServersRequestApplicationIDsSchema).and(
          type('unknown').describe('Request to filter Source Servers list by application IDs.'),
        ),
        'isArchived?': type(BooleanSchema).and(
          type('unknown').describe('Request to filter Source Servers list by archived.'),
        ),
        'lifeCycleStates?': type(LifeCycleStatesSchema).and(
          type('unknown').describe('Request to filter Source Servers list by life cycle states.'),
        ),
        'replicationTypes?': type(ReplicationTypesSchema).and(
          type('unknown').describe('Request to filter Source Servers list by replication type.'),
        ),
        'sourceServerIDs?': type(DescribeSourceServersRequestFiltersIDsSchema).and(
          type('unknown').describe('Request to filter Source Servers list by Source Server ID.'),
        ),
      }).describe('Request to filter Source Servers list.'),
    }),
  )
  .output(DescribeSourceServersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
