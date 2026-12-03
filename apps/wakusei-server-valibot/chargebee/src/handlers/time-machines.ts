import { os } from '@orpc/server'
import * as v from 'valibot'
import { TimeMachineSchema } from '../components'

export const getTimeMachinesTimeMachineName = os
  .route({
    method: 'GET',
    path: '/time_machines/{time-machine-name}',
    tags: ['time_machines'],
    summary: 'Retrieve a time machine',
    description:
      "Retrieves the time machine. Currently only one time machine is available per site and is named 'delorean'.\n",
  })
  .input(v.object({ 'time-machine-name': v.string() }))
  .output(
    v.pipe(
      v.object({
        time_machine: v.pipe(
          TimeMachineSchema,
          v.description('Resource object representing time_machine\n'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTimeMachinesTimeMachineNameTravelForward = os
  .route({
    method: 'POST',
    path: '/time_machines/{time-machine-name}/travel_forward',
    tags: ['time_machines'],
    summary: 'Travel forward',
    description:
      'Travel forward in time. This operation is **asynchronous**\n.\nYou need to check if the "start afresh" operation has completed by checking if the time travel status is **successful**\nby retrieving the time machine in a loop with a minimum delay of 3 secs between two retrieve requests.\nUse method **waitForTimeTravelCompletion()** on the returned time_machine resource which will block until the time travel completes. Use method **waitForTimeTravelCompletion()** on the returned time_machine resource which will block until the time travel completes.\n',
  })
  .input(v.object({ 'time-machine-name': v.string() }))
  .output(
    v.pipe(
      v.object({
        time_machine: v.pipe(
          TimeMachineSchema,
          v.description('Resource object representing time_machine\n'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTimeMachinesTimeMachineNameStartAfresh = os
  .route({
    method: 'POST',
    path: '/time_machines/{time-machine-name}/start_afresh',
    tags: ['time_machines'],
    summary: 'Start afresh',
    description:
      'Restart the time machine. This will clear the "customer" data like customer details, subscriptions, invoices, transactions. Also a time travel is initiated to travel back to specified genesis time.\n\n**Note:**\nThis API call is asynchronous.\nYou need to check if the "start afresh" operation has completed by checking if the time travel status is **successful**\nby retrieving the time machine in a loop with a minimum delay of 3 secs between two retrieve requests. In case you are using any of the client libraries, use the **wait for time travel completion**\nfunction provided as a instance method in the library.\nUse method **waitForTimeTravelCompletion()** on the returned **time_machine** resource which will block until the time travel completes. Use method **waitForTimeTravelCompletion()** on the returned **time_machine** resource which will block until the time travel completes. Use method **wait_for_time_travel_completion** on the returned **time_machine** resource which will block until the time travel completes. Use method **wait_for_time_travel_completion** on the returned **time_machine** resource which will block until the time travel completes. Use method **WaitForTimeTravelCompletion** on the returned **time_machine** resource which will block until the time travel completes. Use method **wait_for_time_travel_completion** on the returned **time_machine** resource which will block until the time travel completes. Use method **waitForTimeTravelCompletion** on the returned **time_machine** resource which will block until the time travel completes. Use method **wait_for_time_travel_completion** on the returned **time_machine** resource which will block until the time travel completes.\n',
  })
  .input(v.object({ 'time-machine-name': v.string() }))
  .output(
    v.pipe(
      v.object({
        time_machine: v.pipe(
          TimeMachineSchema,
          v.description('Resource object representing time_machine\n'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
