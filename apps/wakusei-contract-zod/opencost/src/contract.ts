import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AllocationResponseSchema,
  AssetsResponseSchema,
  CloudCostResponseSchema,
  InferenceCostSetRangeResponseSchema,
  InferenceCostSetResponseSchema,
} from './components'

export const contract = {
  getAllocation: oc
    .route({
      method: 'GET',
      path: '/allocation',
      summary: 'query for costs and resources allocated to Kubernetes workloads',
      description:
        "The standard OpenCost API query for costs and resources allocated to Kubernetes workloads.  Note that 'data' is an array of sets (one per 'step').\n",
      successDescription: 'Success',
    })
    .input(
      z.object({
        window: z.string(),
        aggregate: z.string().exactOptional(),
        step: z.string().exactOptional(),
        accumulate: z.stringbool().exactOptional(),
      }),
    )
    .output(AllocationResponseSchema),
  getAssets: oc
    .route({
      method: 'GET',
      path: '/assets',
      summary: 'query for underlying infrastructure assets',
      description: 'Returns the costs of Nodes, Disks, and Load Balancers.',
      successDescription: 'Success',
    })
    .input(z.object({ window: z.string() }))
    .output(AssetsResponseSchema),
  getCloudCost: oc
    .route({
      method: 'GET',
      path: '/cloudCost',
      summary: 'query for cloud provider billing data',
      description:
        'Retrieves non-K8s cloud provider costs via cloud integration. Requires `CLOUD_COST_ENABLED=true`; when disabled this route is not registered and requests return 404.',
      successDescription: 'Success',
    })
    .input(z.object({ window: z.string() }))
    .output(CloudCostResponseSchema),
  getInferenceCostTotal: oc
    .route({
      method: 'GET',
      path: '/inferenceCost/total',
      summary: 'query for aggregated AI inference costs',
      description:
        'Returns a single aggregated InferenceCostSet covering the full requested window. Costs are broken down per model/namespace with blended and differentiated (input/output) cost-per-million-token rates under the chosen cost basis. Requires `INFERENCE_COST_ENABLED=true`.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        window: z.string(),
        costBasis: z.enum(['allocation', 'usage']).default('allocation').exactOptional(),
        aggregate: z.string().exactOptional(),
        accumulate: z.enum(['hour', 'day', 'week', 'month']).exactOptional(),
        filter: z.string().exactOptional(),
      }),
    )
    .output(InferenceCostSetResponseSchema),
  getInferenceCostTimeseries: oc
    .route({
      method: 'GET',
      path: '/inferenceCost/timeseries',
      summary: 'query for AI inference costs as a time series',
      description:
        'Returns one InferenceCostSet per time step within the requested window. The `accumulate` parameter is required and defines the step size. All other parameters are identical to `/inferenceCost/total`. Requires `INFERENCE_COST_ENABLED=true`.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        window: z.string(),
        accumulate: z.enum(['hour', 'day', 'week', 'month']),
        costBasis: z.enum(['allocation', 'usage']).default('allocation').exactOptional(),
        aggregate: z.string().exactOptional(),
        filter: z.string().exactOptional(),
      }),
    )
    .output(InferenceCostSetRangeResponseSchema),
}
