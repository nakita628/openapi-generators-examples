import { oc } from '@orpc/contract'
import { type } from 'arktype'

export const contract = {
  getDataIpGeolocationFull: oc
    .route({
      method: 'GET',
      path: '/data/ip-geolocation-full',
      summary: 'IP Geolocation with Confidence Area and Hazard Report API',
      description:
        'This API returns additional security hazard report in addition to confidence area and locality information.',
    })
    .input(
      type({ 'ip?': type('string'), 'localityLanguage?': type('string'), 'key?': type('string') }),
    ),
  getDataIpGeolocationWithConfidence: oc
    .route({
      method: 'GET',
      path: '/data/ip-geolocation-with-confidence',
      summary: 'IP Geolocation with Confidence Area API',
      description:
        'Returns list of geocoordinates which represents estimated geolocation confidence area.',
    })
    .input(
      type({ 'ip?': type('string'), 'localityLanguage?': type('string'), 'key?': type('string') }),
    ),
}
