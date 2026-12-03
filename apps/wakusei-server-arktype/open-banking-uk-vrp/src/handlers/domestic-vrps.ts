import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  OBDomesticVRPDetailsSchema,
  OBDomesticVRPRequestSchema,
  OBDomesticVRPResponseSchema,
} from '../components'

export const postDomesticVrps = os
  .route({
    method: 'POST',
    path: '/domestic-vrps',
    tags: ['Domestic VRPs'],
    summary: 'Initiate a Domestic VRP',
    description:
      'Enables a PISP to initiate a Domestic VRP transaction under an already PSU-approved Domestic VRP Consent.',
    successStatus: 201,
    successDescription: 'Default response',
  })
  .input(OBDomesticVRPRequestSchema)
  .output(OBDomesticVRPResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDomesticVrpsDomesticVRPId = os
  .route({
    method: 'GET',
    path: '/domestic-vrps/{DomesticVRPId}',
    tags: ['Domestic VRPs'],
    summary: 'Get a Domestic VRP',
    description: 'Enables a PISP to retrieve the status of a Domestic VRP transaction.',
    successDescription: 'Default response',
  })
  .input(type({ DomesticVRPId: type('string') }))
  .output(OBDomesticVRPResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDomesticVrpsDomesticVRPIdPaymentDetails = os
  .route({
    method: 'GET',
    path: '/domestic-vrps/{DomesticVRPId}/payment-details',
    tags: ['Domestic VRPs'],
    summary: 'Get details of a Domestic VRP Payment',
    description:
      'Enables a PISP to retrieve detailed information on the status of a Domestic VRP transaction.',
    successDescription: 'Default response',
  })
  .input(type({ DomesticVRPId: type('string') }))
  .output(OBDomesticVRPDetailsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
