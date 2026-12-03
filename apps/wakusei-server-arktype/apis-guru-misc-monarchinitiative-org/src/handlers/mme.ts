import { os } from '@orpc/server'
import { MmeSchema } from '../components'

export const postMmeDisease = os
  .route({
    method: 'POST',
    path: '/mme/disease',
    tags: ['mme'],
    summary: 'Match a patient to diseases based on their phenotypes',
    successDescription: 'Success',
  })
  .input(MmeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMmeFly = os
  .route({
    method: 'POST',
    path: '/mme/fly',
    tags: ['mme'],
    summary: 'Match a patient to fruit fly genes based on similar phenotypes',
    successDescription: 'Success',
  })
  .input(MmeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMmeMouse = os
  .route({
    method: 'POST',
    path: '/mme/mouse',
    tags: ['mme'],
    summary: 'Match a patient to mouse genes based on similar phenotypes',
    successDescription: 'Success',
  })
  .input(MmeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMmeNematode = os
  .route({
    method: 'POST',
    path: '/mme/nematode',
    tags: ['mme'],
    summary: 'Match a patient to nematode genes based on similar phenotypes',
    successDescription: 'Success',
  })
  .input(MmeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMmeZebrafish = os
  .route({
    method: 'POST',
    path: '/mme/zebrafish',
    tags: ['mme'],
    summary: 'Match a patient to zebrafish genes based on similar phenotypes',
    successDescription: 'Success',
  })
  .input(MmeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
