import { os } from '@orpc/server'
import * as z from 'zod'
import { FilterSchema } from '../components'

export const getActionExportTransitGatewayRoutes = os
  .route({
    method: 'GET',
    path: '/#Action=ExportTransitGatewayRoutes',
    description:
      '<p>Exports routes from the specified transit gateway route table to the specified S3 bucket. By default, all routes are exported. Alternatively, you can filter by CIDR range.</p> <p>The routes are saved to the specified bucket in a JSON file. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/tgw/tgw-route-tables.html#tgw-export-route-tables">Export Route Tables to Amazon S3</a> in <i>Transit Gateways</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      TransitGatewayRouteTableId: z.string(),
      Filter: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(FilterSchema, z.any())),
        )
        .exactOptional(),
      S3Bucket: z.string(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('ExportTransitGatewayRoutes'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionExportTransitGatewayRoutes = os
  .route({
    method: 'POST',
    path: '/#Action=ExportTransitGatewayRoutes',
    description:
      '<p>Exports routes from the specified transit gateway route table to the specified S3 bucket. By default, all routes are exported. Alternatively, you can filter by CIDR range.</p> <p>The routes are saved to the specified bucket in a JSON file. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/tgw/tgw-route-tables.html#tgw-export-route-tables">Export Route Tables to Amazon S3</a> in <i>Transit Gateways</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('ExportTransitGatewayRoutes'), Version: z.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
