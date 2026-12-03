import { oc } from '@orpc/contract'
import * as v from 'valibot'

export const contract = {
  postAnythingAllParamTypesIdId2: oc
    .route({
      method: 'POST',
      path: '/anything/all-param-types/{id}/{id2}',
      summary: 'Utilizes all available parameter types.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        id2: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        queryParam: v.optional(v.string()),
        queryParam2: v.optional(v.string()),
        name: v.optional(v.string()),
        status: v.optional(
          v.pipe(
            v.picklist(['available', 'pending', 'sold']),
            v.description('An enum with available options'),
          ),
        ),
      }),
    ),
}
