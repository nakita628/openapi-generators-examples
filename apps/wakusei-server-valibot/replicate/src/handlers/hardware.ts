import { os } from '@orpc/server'
import * as v from 'valibot'

export const getHardware = os
  .route({
    method: 'GET',
    path: '/hardware',
    summary: 'List available hardware for models',
    description:
      'Example cURL request:\n\n```console\ncurl -s \\\n  -H "Authorization: Bearer $REPLICATE_API_TOKEN" \\\n  https://api.replicate.com/v1/hardware\n```\n\nThe response will be a JSON array of hardware objects:\n\n```json\n[\n    {"name": "CPU", "sku": "cpu"},\n    {"name": "Nvidia T4 GPU", "sku": "gpu-t4"},\n    {"name": "Nvidia A40 GPU", "sku": "gpu-a40-small"},\n    {"name": "Nvidia A40 (Large) GPU", "sku": "gpu-a40-large"},\n]\n```\n',
    successDescription: 'Success',
  })
  .output(
    v.array(
      v.partial(
        v.object({
          name: v.pipe(v.string(), v.description('The name of the hardware.')),
          sku: v.pipe(v.string(), v.description('The SKU of the hardware.')),
        }),
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
