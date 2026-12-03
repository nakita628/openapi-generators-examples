import { initTRPC } from '@trpc/server'
import { acceptanceRequestedRouter } from './acceptance-requested'
import { attemptedDeliveryQueryResolvedRouter } from './attempted-delivery-query-resolved'
import { checkoutRouter } from './checkout'
import { consumersRouter } from './consumers'
import { deliveryFailedRouter } from './delivery-failed'
import { deliveryFeesRouter } from './delivery-fees'
import { deliveryRouter } from './delivery'
import { driverAssignedToDeliveryRouter } from './driver-assigned-to-delivery'
import { driverAtDeliveryAddressRouter } from './driver-at-delivery-address'
import { driverAtRestaurantRouter } from './driver-at-restaurant'
import { driverHasDeliveredOrderRouter } from './driver-has-delivered-order'
import { driverLocationRouter } from './driver-location'
import { driverOnTheirWayToDeliveryAddressRouter } from './driver-on-their-way-to-delivery-address'
import { lateOrderCompensationQueryRouter } from './late-order-compensation-query'
import { lateOrderQueryRouter } from './late-order-query'
import { menuIngestionCompleteRouter } from './menu-ingestion-complete'
import { orderAcceptedRouter } from './order-accepted'
import { orderCancelledRouter } from './order-cancelled'
import { orderEligibleForRestaurantCompensationRouter } from './order-eligible-for-restaurant-compensation'
import { orderIsReadyForPickupRouter } from './order-is-ready-for-pickup'
import { orderReadyForPreparationAsyncRouter } from './order-ready-for-preparation-async'
import { orderReadyForPreparationSyncRouter } from './order-ready-for-preparation-sync'
import { orderRejectedRouter } from './order-rejected'
import { orderRequiresDeliveryAcceptanceRouter } from './order-requires-delivery-acceptance'
import { orderTimeUpdatedRouter } from './order-time-updated'
import { ordersRouter } from './orders'
import { redeliveryRequestedRouter } from './redelivery-requested'
import { restaurantOfflineStatusRouter } from './restaurant-offline-status'
import { restaurantOnlineStatusRouter } from './restaurant-online-status'
import { restaurantsRouter } from './restaurants'
import { searchRouter } from './search'
import { sendToPosFailedRouter } from './send-to-pos-failed'
import { v1Router } from './v1'
import { rootRouter } from './root'

const t = initTRPC.create()

export const appRouter = t.router({
  acceptanceRequested: acceptanceRequestedRouter,
  attemptedDeliveryQueryResolved: attemptedDeliveryQueryResolvedRouter,
  checkout: checkoutRouter,
  consumers: consumersRouter,
  deliveryFailed: deliveryFailedRouter,
  deliveryFees: deliveryFeesRouter,
  delivery: deliveryRouter,
  driverAssignedToDelivery: driverAssignedToDeliveryRouter,
  driverAtDeliveryAddress: driverAtDeliveryAddressRouter,
  driverAtRestaurant: driverAtRestaurantRouter,
  driverHasDeliveredOrder: driverHasDeliveredOrderRouter,
  driverLocation: driverLocationRouter,
  driverOnTheirWayToDeliveryAddress: driverOnTheirWayToDeliveryAddressRouter,
  lateOrderCompensationQuery: lateOrderCompensationQueryRouter,
  lateOrderQuery: lateOrderQueryRouter,
  menuIngestionComplete: menuIngestionCompleteRouter,
  orderAccepted: orderAcceptedRouter,
  orderCancelled: orderCancelledRouter,
  orderEligibleForRestaurantCompensation: orderEligibleForRestaurantCompensationRouter,
  orderIsReadyForPickup: orderIsReadyForPickupRouter,
  orderReadyForPreparationAsync: orderReadyForPreparationAsyncRouter,
  orderReadyForPreparationSync: orderReadyForPreparationSyncRouter,
  orderRejected: orderRejectedRouter,
  orderRequiresDeliveryAcceptance: orderRequiresDeliveryAcceptanceRouter,
  orderTimeUpdated: orderTimeUpdatedRouter,
  orders: ordersRouter,
  redeliveryRequested: redeliveryRequestedRouter,
  restaurantOfflineStatus: restaurantOfflineStatusRouter,
  restaurantOnlineStatus: restaurantOnlineStatusRouter,
  restaurants: restaurantsRouter,
  search: searchRouter,
  sendToPosFailed: sendToPosFailedRouter,
  v1: v1Router,
  root: rootRouter,
})
