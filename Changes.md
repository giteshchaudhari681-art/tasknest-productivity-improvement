# Changes

## How the Productivity Score originally worked

The original feature mixed two different scoring systems:

- `server/controllers/taskController.js` directly increased a stored `Score.value` by `+5` when a task was created.
- The same controller added another `+10` when a task was marked completed.
- `server/controllers/scoreController.js` then fetched the stored score and added an extra dynamic bonus from `server/utils/scoreHelper.js`.
- Deleting a task never reduced the stored score, so the number could keep rising even when the underlying work was removed.

That made the score hard to trust because it did not reflect a single source of truth.

## Issues discovered

- Creating a task increased productivity even though no work had been completed.
- Completing a task increased the stored score, and then the score endpoint added another bonus on top of it.
- Deleting completed tasks did not lower the score.
- The requirement mentioned important tasks, but the data model and UI had no support for them.
- The dashboard showed a single number without explaining what influenced it.

## Improvements implemented

- Replaced the mixed stored-plus-dynamic score with one clear dynamic calculation based entirely on tasks.
- Added `isImportant` to tasks so users can explicitly mark work that matters more.
- Added `completedAt` to tasks so consistency can be measured from actual completion history.
- Updated task creation and task updates so users can mark tasks important and toggle that state later.
- Removed score mutations from task create/update/delete flows.
- Updated the score API to return a full summary with:
  - total score
  - completed task count
  - completed important task count
  - consistency streak
  - points breakdown
- Updated the dashboard UI so users can:
  - mark tasks as important
  - see important badges on tasks
  - understand how the score is built

## New scoring model

- `10` points for each completed task
- `+10` extra for each completed important task
- `+5` points for each day in the current consistency streak

This makes the behavior easier to explain:

- finishing work increases the score
- finishing important work increases it more
- staying consistent over multiple days adds a bonus

## Files changed

- `server/prisma/schema.prisma`
- `server/controllers/taskController.js`
- `server/controllers/scoreController.js`
- `server/utils/scoreHelper.js`
- `server/prisma/seed.js`
- `client/src/services/api.js`
- `client/src/components/TaskForm.jsx`
- `client/src/components/TaskCard.jsx`
- `client/src/components/ScoreWidget.jsx`
- `client/src/pages/Dashboard.jsx`
- `client/src/pages/Tasks.jsx`
- `client/src/styles/global.css`

## Deployment links

- Frontend Deployment Link: Not deployed in this environment
- Backend Deployment Link: Not deployed in this environment
