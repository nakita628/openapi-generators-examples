import { os } from '@orpc/server'
import * as v from 'valibot'
import { RigErrorSchema, RigInstanceSchema, RigSchema } from '../components'

export const getClustersClusterIDRigs = os
  .route({
    method: 'GET',
    path: '/clusters/{clusterID}/rigs',
    tags: ['admin'],
    summary: 'List rigs of a cluster',
    description:
      'List the orchestrator node pools ("rigs") of a cluster with a snapshot of their scaling groups. Forwarded to the cluster\'s edge service; a cluster with no rig management configured returns an empty list, and the local cluster answers 501.\n',
    successDescription: 'Successfully returned the rigs of the cluster',
  })
  .input(
    v.object({
      clusterID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(RigSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putClustersClusterIDRigsRigIDCapacity = os
  .route({
    method: 'PUT',
    path: '/clusters/{clusterID}/rigs/{rigID}/capacity',
    tags: ['admin'],
    summary: 'Set the capacity of a rig',
    description:
      "Set the desired instance count on the rig's scaling group. The value is passed to the cloud provider unchanged; violations of the group's bounds or conflicting concurrent operations surface as errors.\n",
    successStatus: 202,
    successDescription: 'Capacity change accepted',
  })
  .input(
    v.object({
      clusterID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      rigID: v.string(),
      desired: v.pipe(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        v.description('Absolute desired number of instances in the rig'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteClustersClusterIDRigsInstancesInstanceID = os
  .route({
    method: 'DELETE',
    path: '/clusters/{clusterID}/rigs/instances/{instanceID}',
    tags: ['admin'],
    summary: 'Terminate an instance of a rig',
    description:
      "Terminate an instance in whichever rig's scaling group it belongs to. The caller chooses whether the rig shrinks or the instance is replaced.\n",
    successStatus: 202,
    successDescription: 'Instance termination accepted',
  })
  .input(
    v.object({
      clusterID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      instanceID: v.string(),
      decrementDesired: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClustersClusterIDRigsRigIDInstances = os
  .route({
    method: 'GET',
    path: '/clusters/{clusterID}/rigs/{rigID}/instances',
    tags: ['admin'],
    summary: 'List the instances attached to a rig',
    description:
      "List the instances attached to the rig's scaling group with their creation time and transition state, sorted by instance ID.\n",
    successDescription: 'Successfully returned the instances of the rig',
  })
  .input(
    v.object({
      clusterID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      rigID: v.string(),
    }),
  )
  .output(v.array(RigInstanceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClustersClusterIDRigsRigIDErrors = os
  .route({
    method: 'GET',
    path: '/clusters/{clusterID}/rigs/{rigID}/errors',
    tags: ['admin'],
    summary: 'List recent scaling errors of a rig',
    description:
      "List recent scaling errors on the rig's scaling group (e.g. failed instance creations due to resource exhaustion), newest first.\n",
    successDescription: 'Successfully returned the scaling errors of the rig',
  })
  .input(
    v.object({
      clusterID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      rigID: v.string(),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(50),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
    }),
  )
  .output(v.array(RigErrorSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
