import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMealplannerGenerate = os.getMealplannerGenerate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMealplannerUsernameDayDate = os.deleteMealplannerUsernameDayDate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMealplannerUsernameItems = os.postMealplannerUsernameItems.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteMealplannerUsernameItemsId = os.deleteMealplannerUsernameItemsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMealplannerUsernameShoppingList = os.getMealplannerUsernameShoppingList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMealplannerUsernameShoppingListItems =
  os.postMealplannerUsernameShoppingListItems.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMealplannerUsernameShoppingListItemsId =
  os.deleteMealplannerUsernameShoppingListItemsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMealplannerUsernameShoppingListStartDateEndDate =
  os.postMealplannerUsernameShoppingListStartDateEndDate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMealplannerUsernameTemplates = os.getMealplannerUsernameTemplates.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMealplannerUsernameTemplates = os.postMealplannerUsernameTemplates.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMealplannerUsernameTemplatesId = os.getMealplannerUsernameTemplatesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteMealplannerUsernameTemplatesId = os.deleteMealplannerUsernameTemplatesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMealplannerUsernameWeekStartDate = os.getMealplannerUsernameWeekStartDate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
