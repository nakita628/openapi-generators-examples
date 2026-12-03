import { oc } from '@orpc/contract'
import * as z from 'zod'
import { OCSMetaSchema } from './components'

export const contract = {
  putOcsV2PhpAppsViewerApiV1ConfigKey: oc
    .route({
      method: 'PUT',
      path: '/ocs/v2.php/apps/viewer/api/v1/config/{key}',
      tags: ['config'],
      summary: "Set one of the user's viewer settings",
      successDescription: 'Setting saved',
    })
    .input(
      z.object({
        key: z.string(),
        value: z
          .xor([
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
            z.boolean(),
          ])
          .meta({
            description:
              'Its new value: a number for a setting with a range, true or false for a toggle',
          }),
      }),
    )
    .output(
      z.object({
        ocs: z.object({
          meta: OCSMetaSchema,
          data: z.object({
            key: z.string(),
            value: z.xor([
              z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64()),
              z.boolean(),
            ]),
          }),
        }),
      }),
    ),
}
