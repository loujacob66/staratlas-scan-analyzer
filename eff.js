node:events:485
      throw er; // Unhandled 'error' event
      ^

Error: ENOENT: no such file or directory, open 'scan_stats.csv'
Emitted 'error' event on ReadStream instance at:
    at emitErrorNT (node:internal/streams/destroy:170:8)
    at emitErrorCloseNT (node:internal/streams/destroy:129:3)
    at process.processTicksAndRejections (node:internal/process/task_queues:90:21) {
  errno: -2,
  code: 'ENOENT',
  syscall: 'open',
  path: 'scan_stats.csv'
}

