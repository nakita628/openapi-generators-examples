import { os } from '@orpc/server'
import { HyperparameterModelSchema } from '../components'

export const getHyperparameter = os
  .route({
    method: 'GET',
    path: '/hyperparameter',
    tags: ['Hyperparameter Management'],
    summary: 'Get hyperparameters',
    description: 'Get entity global hyperparameters.',
    successDescription: 'Success',
  })
  .output(HyperparameterModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postHyperparameter = os
  .route({
    method: 'POST',
    path: '/hyperparameter',
    tags: ['Hyperparameter Management'],
    summary: 'Set hyperparameters',
    description:
      'Set entity global hyperparameters. Hyperparameters can be overwritten by user and planning level (add to JSON body).',
    successDescription: 'Success',
  })
  .input(HyperparameterModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
