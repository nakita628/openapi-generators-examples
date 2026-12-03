import { oc } from '@orpc/contract'
import { AirtravelMultilegRequestSchema } from './components'

export const contract = {
  postAirtravelCoordinates: oc.route({
    method: 'POST',
    path: '/airtravelCoordinates',
    tags: ['AirtravelCoordinates'],
    summary: 'airtravelCoordinates',
  }),
  patchAirtravelCoordinatesConfirmCarbonOffset: oc.route({
    method: 'PATCH',
    path: '/airtravelCoordinates/confirmCarbonOffset',
    tags: ['AirtravelCoordinates'],
    summary: 'confirmCarbonOffset',
  }),
  patchAirtravelCoordinatesConfirmPayment: oc.route({
    method: 'PATCH',
    path: '/airtravelCoordinates/confirmPayment',
    tags: ['AirtravelCoordinates'],
    summary: 'confirmPayment',
  }),
  patchAirtravelCoordinatesConfirmPlanting: oc.route({
    method: 'PATCH',
    path: '/airtravelCoordinates/confirmPlanting',
    tags: ['AirtravelCoordinates'],
    summary: 'confirmPlanting',
  }),
  patchAirtravelCoordinatesConfirmTransaction: oc.route({
    method: 'PATCH',
    path: '/airtravelCoordinates/confirmTransaction',
    tags: ['AirtravelCoordinates'],
    summary: 'confirmTransaction',
  }),
  postAirtravelMultileg: oc
    .route({
      method: 'POST',
      path: '/airtravelMultileg',
      tags: ['airtravelMultileg'],
      summary: 'airtravelMultileg',
    })
    .input(AirtravelMultilegRequestSchema),
  patchAirtravelMultilegConfirmCarbonOffset: oc.route({
    method: 'PATCH',
    path: '/airtravelMultileg/confirmCarbonOffset',
    tags: ['airtravelMultileg'],
    summary: 'confirmCarbonOffset',
  }),
  patchAirtravelMultilegConfirmPayment: oc.route({
    method: 'PATCH',
    path: '/airtravelMultileg/confirmPayment',
    tags: ['airtravelMultileg'],
    summary: 'confirmPayment',
  }),
  patchAirtravelMultilegConfirmPlanting: oc.route({
    method: 'PATCH',
    path: '/airtravelMultileg/confirmPlanting',
    tags: ['airtravelMultileg'],
    summary: 'confirmPlanting',
  }),
  patchAirtravelMultilegConfirmTransaction: oc.route({
    method: 'PATCH',
    path: '/airtravelMultileg/confirmTransaction',
    tags: ['airtravelMultileg'],
    summary: 'confirmTransaction',
  }),
  postEcommerceDelivery: oc.route({
    method: 'POST',
    path: '/ecommerceDelivery',
    tags: ['EcommerceDelivery'],
    summary: 'ecommerceDelivery',
  }),
  patchEcommerceDeliveryConfirmCarbonOffset: oc.route({
    method: 'PATCH',
    path: '/ecommerceDelivery/confirmCarbonOffset',
    tags: ['EcommerceDelivery'],
    summary: 'confirmCarbonOffset',
  }),
  patchEcommerceDeliveryConfirmPayment: oc.route({
    method: 'PATCH',
    path: '/ecommerceDelivery/confirmPayment',
    tags: ['EcommerceDelivery'],
    summary: 'confirmPayment',
  }),
  patchEcommerceDeliveryConfirmPlanting: oc.route({
    method: 'PATCH',
    path: '/ecommerceDelivery/confirmPlanting',
    tags: ['EcommerceDelivery'],
    summary: 'confirmPlanting',
  }),
  patchEcommerceDeliveryConfirmTransaction: oc.route({
    method: 'PATCH',
    path: '/ecommerceDelivery/confirmTransaction',
    tags: ['EcommerceDelivery'],
    summary: 'confirmTransaction',
  }),
  postRequestApiKey: oc.route({
    method: 'POST',
    path: '/requestApiKey',
    tags: ['Request Api Key'],
    summary: 'requestApiKey',
  }),
  postRoadDistance: oc.route({
    method: 'POST',
    path: '/roadDistance',
    tags: ['RoadDistance'],
    summary: 'RoadDistance',
  }),
  patchRoadDistanceConfirmCarbonOffset: oc.route({
    method: 'PATCH',
    path: '/roadDistance/confirmCarbonOffset',
    tags: ['RoadDistance'],
    summary: 'confirmCarbonOffset',
  }),
  patchRoadDistanceConfirmPayment: oc.route({
    method: 'PATCH',
    path: '/roadDistance/confirmPayment',
    tags: ['RoadDistance'],
    summary: 'confirmPayment',
  }),
  patchRoadDistanceConfirmPlanting: oc.route({
    method: 'PATCH',
    path: '/roadDistance/confirmPlanting',
    tags: ['RoadDistance'],
    summary: 'confirmPlanting',
  }),
  patchRoadDistanceConfirmTransaction: oc.route({
    method: 'PATCH',
    path: '/roadDistance/confirmTransaction',
    tags: ['RoadDistance'],
    summary: 'confirmTransaction',
  }),
  postUrbanDelivery: oc.route({
    method: 'POST',
    path: '/urbanDelivery',
    tags: ['UrbanDelivery'],
    summary: 'urbanDelivery',
  }),
  patchUrbanDeliveryConfirmCarbonOffset: oc.route({
    method: 'PATCH',
    path: '/urbanDelivery/confirmCarbonOffset',
    tags: ['UrbanDelivery'],
    summary: 'confirmCarbonOffset',
  }),
  patchUrbanDeliveryConfirmPayment: oc.route({
    method: 'PATCH',
    path: '/urbanDelivery/confirmPayment',
    tags: ['UrbanDelivery'],
    summary: 'confirmPayment',
  }),
  patchUrbanDeliveryConfirmPlanting: oc.route({
    method: 'PATCH',
    path: '/urbanDelivery/confirmPlanting',
    tags: ['UrbanDelivery'],
    summary: 'confirmPlanting',
  }),
  patchUrbanDeliveryConfirmTransaction: oc.route({
    method: 'PATCH',
    path: '/urbanDelivery/confirmTransaction',
    tags: ['UrbanDelivery'],
    summary: 'confirmTransaction',
  }),
}
