import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        key: type('string'),
        value: type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .or('boolean')
          .describe(
            'Its new value: a number for a setting with a range, true or false for a toggle',
          ),
      }),
    )
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({
            key: 'string',
            value: type(
              type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                ),
            ).or('boolean'),
          }),
        }),
      }),
    ),
}
