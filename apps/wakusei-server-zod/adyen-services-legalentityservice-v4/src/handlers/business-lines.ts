import { os } from '@orpc/server'
import * as z from 'zod'
import {
  BusinessLineInfoSchema,
  BusinessLineSchema,
  SourceOfFundsSchema,
  WebDataExemptionSchema,
  WebDataSchema,
} from '../components'

export const postBusinessLines = os
  .route({
    method: 'POST',
    path: '/businessLines',
    tags: ['Business lines'],
    summary: 'Create a business line',
    description:
      "Creates a business line. \n\nThis resource contains information about your user's line of business, including their industry and their source of funds. Adyen uses this information to verify your users as required by payment industry regulations.Adyen informs you of the verification results through webhooks or API responses.\n\nYou can create a maximum of 200 business lines per legal entity for payment processing.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n",
    successDescription: 'OK - the request has succeeded.',
  })
  .input(BusinessLineInfoSchema)
  .output(BusinessLineSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBusinessLinesId = os
  .route({
    method: 'GET',
    path: '/businessLines/{id}',
    tags: ['Business lines'],
    summary: 'Get a business line',
    description:
      'Returns the detail of a business line.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(z.object({ id: z.string() }))
  .output(BusinessLineSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBusinessLinesId = os
  .route({
    method: 'DELETE',
    path: '/businessLines/{id}',
    tags: ['Business lines'],
    summary: 'Delete a business line',
    description:
      "Deletes a business line.\n\n >If you delete a business line linked to a [payment method](https://docs.adyen.com/development-resources/paymentmethodvariant#management-api), it can affect your merchant account's ability to use the [payment method](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/_merchantId_/paymentMethodSettings). The business line is removed from all linked merchant accounts.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n",
    successStatus: 204,
    successDescription:
      'No Content - look at the actual response code for the status of the request. ',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchBusinessLinesId = os
  .route({
    method: 'PATCH',
    path: '/businessLines/{id}',
    tags: ['Business lines'],
    summary: 'Update a business line',
    description:
      'Updates a business line.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(
    z.object({
      id: z.string(),
      industryCode: z
        .string()
        .meta({
          description:
            'A code that represents the industry of your legal entity. For example, **4431A** for computer software stores.',
        })
        .exactOptional(),
      industryCodeDescription: z
        .string()
        .meta({ description: 'The description of the industry code.', readOnly: true })
        .exactOptional(),
      salesChannels: z
        .array(z.string())
        .meta({
          description:
            'A list of channels where goods or services are sold.\n\nPossible values: **pos**, **posMoto**, **eCommerce**, **ecomMoto**, **payByLink**.\n\nRequired only in combination with the `service` **paymentProcessing**.',
        })
        .exactOptional(),
      sourceOfFunds: SourceOfFundsSchema.exactOptional(),
      webData: z
        .array(WebDataSchema)
        .meta({
          description:
            "List of website URLs where your user's goods or services are sold. When this is required for a service but your user does not have an online presence, provide the reason in the `webDataExemption` object.",
        })
        .exactOptional(),
      webDataExemption: WebDataExemptionSchema.exactOptional(),
    }),
  )
  .output(BusinessLineSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
