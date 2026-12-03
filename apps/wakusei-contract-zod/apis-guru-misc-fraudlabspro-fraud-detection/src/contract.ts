import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  postV1OrderFeedback: oc
    .route({
      method: 'POST',
      path: '/v1/order/feedback',
      description: 'Feedback the status of an order transaction.',
      successDescription: 'Feedback order response',
    })
    .input(
      z.object({
        id: z.string(),
        key: z.string(),
        format: z.enum(['json', 'xml']).exactOptional(),
        action: z.enum(['APPROVE', 'REJECT', 'REJECT_BLACKLIST']),
        notes: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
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
      z.object({
        ip: z.string(),
        key: z.string(),
        format: z.enum(['json', 'xml']).exactOptional(),
        last_name: z
          .preprocess((val) => (val === '' ? undefined : val), z.string())
          .exactOptional(),
        first_name: z
          .preprocess((val) => (val === '' ? undefined : val), z.string())
          .exactOptional(),
        bill_addr: z
          .preprocess((val) => (val === '' ? undefined : val), z.string())
          .exactOptional(),
        bill_city: z
          .preprocess((val) => (val === '' ? undefined : val), z.string())
          .exactOptional(),
        bill_state: z
          .preprocess((val) => (val === '' ? undefined : val), z.string())
          .exactOptional(),
        bill_country: z
          .preprocess((val) => (val === '' ? undefined : val), z.string())
          .exactOptional(),
        bill_zip_code: z
          .preprocess((val) => (val === '' ? undefined : val), z.string())
          .exactOptional(),
        ship_addr: z
          .preprocess((val) => (val === '' ? undefined : val), z.string())
          .exactOptional(),
        ship_city: z
          .preprocess((val) => (val === '' ? undefined : val), z.string())
          .exactOptional(),
        ship_state: z
          .preprocess((val) => (val === '' ? undefined : val), z.string())
          .exactOptional(),
        ship_country: z.string().exactOptional(),
        ship_zip_code: z
          .preprocess((val) => (val === '' ? undefined : val), z.string())
          .exactOptional(),
        email_domain: z
          .preprocess((val) => (val === '' ? undefined : val), z.string())
          .exactOptional(),
        user_phone: z
          .preprocess((val) => (val === '' ? undefined : val), z.string())
          .exactOptional(),
        email: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
        email_hash: z
          .preprocess((val) => (val === '' ? undefined : val), z.string())
          .exactOptional(),
        username_hash: z
          .preprocess((val) => (val === '' ? undefined : val), z.string())
          .exactOptional(),
        password_hash: z
          .preprocess((val) => (val === '' ? undefined : val), z.string())
          .exactOptional(),
        bin_no: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
        card_hash: z
          .preprocess((val) => (val === '' ? undefined : val), z.string())
          .exactOptional(),
        avs_result: z
          .preprocess((val) => (val === '' ? undefined : val), z.string())
          .exactOptional(),
        cvv_result: z
          .preprocess((val) => (val === '' ? undefined : val), z.string())
          .exactOptional(),
        user_order_id: z
          .preprocess((val) => (val === '' ? undefined : val), z.string())
          .exactOptional(),
        user_order_memo: z
          .preprocess((val) => (val === '' ? undefined : val), z.string())
          .exactOptional(),
        amount: z
          .preprocess(
            (val) => (val === '' ? undefined : val),
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            ),
          )
          .exactOptional(),
        quantity: z
          .preprocess(
            (val) => (val === '' ? undefined : val),
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
          )
          .exactOptional(),
        currency: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
        department: z
          .preprocess((val) => (val === '' ? undefined : val), z.string())
          .exactOptional(),
        payment_mode: z
          .preprocess((val) => (val === '' ? undefined : val), z.string())
          .exactOptional(),
        flp_checksum: z
          .preprocess((val) => (val === '' ? undefined : val), z.string())
          .exactOptional(),
      }),
    ),
}
