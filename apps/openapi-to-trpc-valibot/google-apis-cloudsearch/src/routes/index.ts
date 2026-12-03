import { initTRPC } from '@trpc/server'
import { v1Router } from './v1'
import { v1InitializeCustomerRouter } from './v1-initialize-customer'

const t = initTRPC.create()

export const appRouter = t.router({
  v1: v1Router,
  v1InitializeCustomer: v1InitializeCustomerRouter,
})
