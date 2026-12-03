import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        key: v.string(),
        value: v.pipe(
          v.union([
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.boolean(),
          ]),
          v.description(
            'Its new value: a number for a setting with a range, true or false for a toggle',
          ),
        ),
      }),
    )
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.object({
            key: v.string(),
            value: v.union([
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.boolean(),
            ]),
          }),
        }),
      }),
    ),
}
