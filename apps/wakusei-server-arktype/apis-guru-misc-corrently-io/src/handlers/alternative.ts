import { os } from '@orpc/server'
import { type } from 'arktype'
import { EaseeChargerSchema, OmmetersSchema } from '../components'

export const getAlternativeEaseeLastSessions = os
  .route({
    method: 'GET',
    path: '/alternative/easee/lastSessions',
    tags: ['easee'],
    summary:
      'Returns lastSession info for all easee wallboxes (chargers) given user has access to.',
    description: 'Refer to easee.cloud API for details.\n',
    successDescription: 'Success',
  })
  .input(type({ 'username?': type('string'), 'password?': type('string') }))
  .output(type(EaseeChargerSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAlternativeOcppLastSessions = os
  .route({
    method: 'GET',
    path: '/alternative/ocpp/lastSessions',
    tags: ['OCPP'],
    summary: 'Last Session Info',
    description:
      'Returns lastSession info of OCCP Cloud service for clearing in corrently ecosystem. Might be tested via [OCPP cloud simulator](https://ocpp.corrently.cloud).\nLast session Info of managed EV charging stations connected to the correnty ecosystem.\n',
    successDescription: 'Success',
  })
  .output(type(EaseeChargerSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAlternativeOpenmeterActivities = os
  .route({
    method: 'GET',
    path: '/alternative/openmeter/activities',
    tags: ['OpenMETER'],
    summary:
      'Public shared smart meters installed in Germany and available for subservices and exploration.',
    description:
      'Provides a list of available meterrs in the OpenMETER project ( https://www.openmeter.de/ ) which grants access for analytics as data discovery.\n',
    successDescription: 'Success',
  })
  .output(type(OmmetersSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAlternativeOpenmeterMeters = os
  .route({
    method: 'GET',
    path: '/alternative/openmeter/meters',
    tags: ['OpenMETER'],
    summary:
      'Public shared smart meters installed in Germany and available for subservices and exploration.',
    description:
      'Provides a list of available meterrs in the OpenMETER project ( https://www.openmeter.de/ ) which grants access for analytics as data discovery.\n',
    successDescription: 'Success',
  })
  .output(type(OmmetersSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAlternativeOpenmeterReadings = os
  .route({
    method: 'GET',
    path: '/alternative/openmeter/readings',
    tags: ['OpenMETER'],
    summary:
      'Public shared smart meters installed in Germany and available for subservices and exploration.',
    description:
      'Provides a list of available meterrs in the OpenMETER project ( https://www.openmeter.de/ ) which grants access for analytics as data discovery.\n',
    successDescription: 'Success',
  })
  .output(type(OmmetersSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
