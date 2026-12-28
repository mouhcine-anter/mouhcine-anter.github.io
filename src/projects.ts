// The cards that circle your photo. Edit, add or delete lines to match what you finished.
export type Kind = 'web' | 'systems' | 'infra'

export type Project = {
  name: string
  kind: Kind
  tag: string
  about: string
  code: string[]
  /** GitHub repository */
  repo: string
  /** Live website, when there is one */
  live?: string
}

export const projects: Project[] = [
  { name: 'Libft', kind: 'systems', tag: 'C', about: 'My own C standard library.', code: ['size_t ft_strlen(', '  const char *s);'], repo: 'https://github.com/mouhcine-anter/libft' },
  { name: 'ft_printf', kind: 'systems', tag: 'C', about: 'printf rebuilt with variadic functions.', code: ['va_start(args, fmt);', 'ft_printf("%d", n);'], repo: 'https://github.com/mouhcine-anter/ft_printf' },
  { name: 'get_next_line', kind: 'systems', tag: 'C', about: 'Reads a file descriptor one line at a time.', code: ['while ((line =', '  get_next_line(fd)))'], repo: 'https://github.com/mouhcine-anter/get_next_line' },
  { name: 'Born2beroot', kind: 'infra', tag: 'Linux', about: 'A configured and hardened Linux server.', code: ['$ sudo ufw status', 'Status: active'], repo: 'https://github.com/mouhcine-anter/Born2beroot' },
  { name: 'push_swap', kind: 'systems', tag: 'Algorithms', about: 'Sorting with two stacks and few moves.', code: ['pb  ra  pb', 'sa  rrb  pa'], repo: 'https://github.com/mouhcine-anter/push_swap' },
  { name: 'pipex', kind: 'systems', tag: 'Unix', about: 'Shell pipes using processes.', code: ['pipe(fd);', 'pid = fork();'], repo: 'https://github.com/mouhcine-anter/pipex' },
  { name: 'fract-ol', kind: 'systems', tag: 'Graphics', about: 'A fractal explorer in C: Mandelbrot and Julia sets, with zoom.', code: ['z = z * z + c;', 'if (|z| > 2) break;'], repo: 'https://github.com/mouhcine-anter/fract-ol' },
  { name: 'Philosophers', kind: 'systems', tag: 'Threads', about: 'Dining philosophers without deadlock or starvation.', code: ['pthread_mutex_lock(', '  &fork[left]);'], repo: 'https://github.com/mouhcine-anter/-Philosophers' },
  { name: 'minishell', kind: 'systems', tag: 'Unix', about: 'A small shell inspired by bash.', code: ['$ ls | grep .c', '$ echo $?'], repo: 'https://github.com/mouhcine-anter/minishell' },
  { name: 'NetPractice', kind: 'infra', tag: 'Network', about: 'TCP/IP addressing, subnetting and routing.', code: ['192.168.1.0/26', 'mask 255.255.255.192'], repo: 'https://github.com/mouhcine-anter/NetPractice' },
  { name: 'cub3D', kind: 'systems', tag: 'Graphics', about: 'A raycasting 3D view in C.', code: ['rayDirX = dirX +', '  planeX * cameraX;'], repo: 'https://github.com/mouhcine-anter/cub3d' },
  { name: 'CPP Modules', kind: 'systems', tag: 'C++', about: 'Object-oriented programming in C++.', code: ['template <typename T>', 'class Array;'], repo: 'https://github.com/mouhcine-anter/cpp_modules' },
  { name: 'ft_irc', kind: 'systems', tag: 'C++', about: 'An IRC server with non-blocking I/O.', code: ['poll(fds, n, -1);', 'JOIN #1337'], repo: 'https://github.com/mouhcine-anter/ft_irc' },
  { name: 'Inception', kind: 'infra', tag: 'Docker', about: 'NGINX and a database run with Docker Compose.', code: ['services:', '  nginx: {build: .}'], repo: 'https://github.com/mouhcine-anter/Inception' },
  { name: 'DefendSOC', kind: 'web', tag: 'Web', about: 'Multi-tenant security platform, built by a team of 5.', code: ['@router.get("/alerts")', 'async def list_alerts()'], repo: 'https://github.com/mouhcine-anter/ft_transcendence', live: 'https://defendsoc.softixe.com/' },
]
