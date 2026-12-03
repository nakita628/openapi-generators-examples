import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postOrders = os.postOrders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putOrdersDeliverystateDriverlocation = os.putOrdersDeliverystateDriverlocation.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putOrdersOrderIdAccept = os.putOrdersOrderIdAccept.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putOrdersOrderIdCancel = os.putOrdersOrderIdCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOrdersOrderIdComplete = os.postOrdersOrderIdComplete.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putOrdersOrderIdDeliverystateAtdeliveryaddress =
  os.putOrdersOrderIdDeliverystateAtdeliveryaddress.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putOrdersOrderIdDeliverystateAtrestaurant =
  os.putOrdersOrderIdDeliverystateAtrestaurant.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putOrdersOrderIdDeliverystateAtrestauranteta =
  os.putOrdersOrderIdDeliverystateAtrestauranteta.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putOrdersOrderIdDeliverystateDelivered =
  os.putOrdersOrderIdDeliverystateDelivered.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putOrdersOrderIdDeliverystateDriverassigned =
  os.putOrdersOrderIdDeliverystateDriverassigned.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putOrdersOrderIdDeliverystateDriverlocation =
  os.putOrdersOrderIdDeliverystateDriverlocation.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putOrdersOrderIdDeliverystateDriverunassigned =
  os.putOrdersOrderIdDeliverystateDriverunassigned.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putOrdersOrderIdDeliverystateOnitsway =
  os.putOrdersOrderIdDeliverystateOnitsway.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putOrdersOrderIdDuedate = os.putOrdersOrderIdDuedate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putOrdersOrderIdIgnore = os.putOrdersOrderIdIgnore.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOrdersOrderIdReadyforcollection = os.postOrdersOrderIdReadyforcollection.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putOrdersOrderIdReject = os.putOrdersOrderIdReject.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOrdersTenantOrderIdConsumerqueriesLateorderRestaurantresponse =
  os.postOrdersTenantOrderIdConsumerqueriesLateorderRestaurantresponse.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postOrdersTenantOrderIdConsumerqueriesLateordercompensationRestaurantresponse =
  os.postOrdersTenantOrderIdConsumerqueriesLateordercompensationRestaurantresponse.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postOrdersTenantOrderIdRestaurantqueriesCompensation =
  os.postOrdersTenantOrderIdRestaurantqueriesCompensation.handler(async ({ input }) => { throw new Error('Not implemented') })
