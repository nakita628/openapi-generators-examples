import { oc } from '@orpc/contract'
import { type } from 'arktype'

export const contract = {
  getClassifierBusinessBatchId: oc
    .route({
      method: 'GET',
      path: '/classifier/business/batch/{id}',
      tags: ['classifier', 'business', 'batch1'],
      summary: 'Get a batch of business transaction classification results.',
      description: 'Get a batch of business transaction classification results.',
      successDescription: 'Returned a batch of business transaction classification results.',
    })
    .input(type({ id: type('string') }))
    .output(
      type({
        'id?': 'string',
        'progress?': 'number',
        'results?': type(
          type({
            'labels?': 'string[]',
            'logo?': 'string',
            'merchant?': 'string',
            'transaction_id?': 'string',
            'website?': 'string',
          }),
        ).array(),
        'status?': 'string',
        'updated_at?': 'string',
      }),
    ),
  getClassifierConsumerBatchId: oc
    .route({
      method: 'GET',
      path: '/classifier/consumer/batch/{id}',
      tags: ['classifier', 'consumer', 'batch'],
      summary: 'Get a batch of consumer transaction classification results.',
      description: 'Get a batch of consumer transaction classification results.',
      successDescription: 'Returned a batch of consumer transaction classification results.',
    })
    .input(type({ id: type('string') }))
    .output(
      type({
        'id?': 'string',
        'progress?': 'number',
        'results?': type(
          type({
            'contact?': type({ 'email?': 'string', 'phone?': 'string' }),
            'labels?': 'string[]',
            'location?': type({
              'address?': 'string',
              'city?': 'string',
              'country?': 'string',
              'lat?': 'number',
              'lon?': 'number',
              'postal_code?': 'string',
            }),
            'logo?': 'string',
            'merchant?': 'string',
            'person?': 'string',
            'rating?': type({ 'reviews?': 'number', 'value?': 'number' }),
            'transaction_id?': 'string',
            'website?': 'string',
          }),
        ).array(),
        'status?': 'string',
        'updated_at?': 'string',
      }),
    ),
}
