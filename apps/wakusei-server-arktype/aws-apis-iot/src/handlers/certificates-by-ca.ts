import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListCertificatesByCAResponseSchema } from '../components'

export const getCertificatesByCaCaCertificateId = os
  .route({
    method: 'GET',
    path: '/certificates-by-ca/{caCertificateId}',
    description:
      '<p>List the device certificates signed by the specified CA certificate.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListCertificatesByCA</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      caCertificateId: type('string')
        .and(/(0x)?[a-fA-F0-9]+/)
        .narrow((data, ctx) => [...data].length === 64 || ctx.mustBe('exactly 64 characters')),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'marker?': type('string')
        .and(/[A-Za-z0-9+\/]+={0,2}/)
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'isAscendingOrder?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(ListCertificatesByCAResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
