import { os } from '@orpc/server'
import { OrderReadyForPreparationSchema } from '../components'

export const postOrderReadyForPreparationAsync = os
  .route({
    method: 'POST',
    path: '/order-ready-for-preparation-async',
    tags: ['Order Webhooks', 'publicly-accessible'],
    summary: 'Order ready for preparation (async)',
    description:
      'This webhook will be invoked when we have determined that an order is ready for preparation. Upon receiving the request, you should perform any preparation-related activities, such as sending the order to the POS system / kitchen screen.\n**NOTE:** This version of the webhook is asynchronous, and we expect a response in two parts:\n  1. We expect an immediate `202` response from this webhook to denote that you have received the request;\n  2. Following that, we expect an [async callback](#section/Async-Webhooks) - indicating either success or failure of the operation. The body for the async callbacks are as below:\n  \n  **Success callback**\n  ```\n  {\n        "status": "Success",\n        "message": "Order successfully sent to POS",\n        "data": {}\n  }\n  ```\n  **Failure callback**\n  ```\n  {\n        "status": "Failure",\n        "message": "{errorMessage}",   // e.g. "The POS is currently in use"\n        "data": {}\n  }\n  ```\n',
    successStatus: 202,
    successDescription:
      'Upon successful receipt of this event, a `202` status code should be returned, indicating the request has been accepted. You should then later respond with the result of processing this request, via the [callback URL](#section/Async-Webhooks) endpoint.',
  })
  .input(OrderReadyForPreparationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
