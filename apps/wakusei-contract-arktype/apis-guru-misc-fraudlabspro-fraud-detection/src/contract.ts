import { oc } from '@orpc/contract'
import { type } from 'arktype'

export const contract = {
  postV1OrderFeedback: oc
    .route({
      method: 'POST',
      path: '/v1/order/feedback',
      description: 'Feedback the status of an order transaction.',
      successDescription: 'Feedback order response',
    })
    .input(
      type({
        id: type('string'),
        key: type('string'),
        'format?': type("'json' | 'xml'"),
        action: type("'APPROVE' | 'REJECT' | 'REJECT_BLACKLIST'"),
        'notes?': type('unknown')
          .pipe((data) => (data === '' ? undefined : data))
          .to('string'),
      }),
    ),
  postV1OrderScreen: oc
    .route({
      method: 'POST',
      path: '/v1/order/screen',
      description: 'Screen order for payment fraud.',
      successDescription: 'Screen order response',
    })
    .input(
      type({
        ip: type('string'),
        key: type('string'),
        'format?': type("'json' | 'xml'"),
        'last_name?': type('unknown')
          .pipe((data) => (data === '' ? undefined : data))
          .to('string'),
        'first_name?': type('unknown')
          .pipe((data) => (data === '' ? undefined : data))
          .to('string'),
        'bill_addr?': type('unknown')
          .pipe((data) => (data === '' ? undefined : data))
          .to('string'),
        'bill_city?': type('unknown')
          .pipe((data) => (data === '' ? undefined : data))
          .to('string'),
        'bill_state?': type('unknown')
          .pipe((data) => (data === '' ? undefined : data))
          .to('string'),
        'bill_country?': type('unknown')
          .pipe((data) => (data === '' ? undefined : data))
          .to('string'),
        'bill_zip_code?': type('unknown')
          .pipe((data) => (data === '' ? undefined : data))
          .to('string'),
        'ship_addr?': type('unknown')
          .pipe((data) => (data === '' ? undefined : data))
          .to('string'),
        'ship_city?': type('unknown')
          .pipe((data) => (data === '' ? undefined : data))
          .to('string'),
        'ship_state?': type('unknown')
          .pipe((data) => (data === '' ? undefined : data))
          .to('string'),
        'ship_country?': type('string'),
        'ship_zip_code?': type('unknown')
          .pipe((data) => (data === '' ? undefined : data))
          .to('string'),
        'email_domain?': type('unknown')
          .pipe((data) => (data === '' ? undefined : data))
          .to('string'),
        'user_phone?': type('unknown')
          .pipe((data) => (data === '' ? undefined : data))
          .to('string'),
        'email?': type('unknown')
          .pipe((data) => (data === '' ? undefined : data))
          .to('string'),
        'email_hash?': type('unknown')
          .pipe((data) => (data === '' ? undefined : data))
          .to('string'),
        'username_hash?': type('unknown')
          .pipe((data) => (data === '' ? undefined : data))
          .to('string'),
        'password_hash?': type('unknown')
          .pipe((data) => (data === '' ? undefined : data))
          .to('string'),
        'bin_no?': type('unknown')
          .pipe((data) => (data === '' ? undefined : data))
          .to('string'),
        'card_hash?': type('unknown')
          .pipe((data) => (data === '' ? undefined : data))
          .to('string'),
        'avs_result?': type('unknown')
          .pipe((data) => (data === '' ? undefined : data))
          .to('string'),
        'cvv_result?': type('unknown')
          .pipe((data) => (data === '' ? undefined : data))
          .to('string'),
        'user_order_id?': type('unknown')
          .pipe((data) => (data === '' ? undefined : data))
          .to('string'),
        'user_order_memo?': type('unknown')
          .pipe((data) => (data === '' ? undefined : data))
          .to('string'),
        'amount?': type('unknown').pipe(
          (data) => (data === '' ? undefined : data),
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
        ),
        'quantity?': type('unknown').pipe(
          (data) => (data === '' ? undefined : data),
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ),
        'currency?': type('unknown')
          .pipe((data) => (data === '' ? undefined : data))
          .to('string'),
        'department?': type('unknown')
          .pipe((data) => (data === '' ? undefined : data))
          .to('string'),
        'payment_mode?': type('unknown')
          .pipe((data) => (data === '' ? undefined : data))
          .to('string'),
        'flp_checksum?': type('unknown')
          .pipe((data) => (data === '' ? undefined : data))
          .to('string'),
      }),
    ),
}
