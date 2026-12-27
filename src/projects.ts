// The cards that circle your photo. Edit, add or delete lines to match what you finished.
export type Kind = 'web' | 'systems' | 'infra'

export type Project = {
  name: string
  kind: Kind
  tag: string
  about: string
  code: string[]
}

export const projects: Project[] = [
  { name: 'Libft', kind: 'systems', tag: 'C', about: 'My own C standard library.', code: ['size_t ft_strlen(', '  const char *s);'] },
  { name: 'ft_printf', kind: 'systems', tag: 'C', about: 'printf rebuilt with variadic functions.', code: ['va_start(args, fmt);', 'ft_printf("%d", n);'] },
  { name: 'get_next_line', kind: 'systems', tag: 'C', about: 'Reads a file descriptor one line at a time.', code: ['while ((line =', '  get_next_line(fd)))'] },
  { name: 'Born2beroot', kind: 'infra', tag: 'Linux', about: 'A configured and hardened Linux server.', code: ['$ sudo ufw status', 'Status: active'] },
  { name: 'push_swap', kind: 'systems', tag: 'Algorithms', about: 'Sorting with two stacks and few moves.', code: ['pb  ra  pb', 'sa  rrb  pa'] },
  { name: 'pipex', kind: 'systems', tag: 'Unix', about: 'Shell pipes using processes.', code: ['pipe(fd);', 'pid = fork();'] },
  { name: 'so_long', kind: 'systems', tag: 'Graphics', about: 'A small 2D game in C.', code: ['1 1 1 1 1', '1 P 0 C E'] },
  { name: 'Philosophers', kind: 'systems', tag: 'Threads', about: 'Dining philosophers without deadlock or starvation.', code: ['pthread_mutex_lock(', '  &fork[left]);'] },
  { name: 'minishell', kind: 'systems', tag: 'Unix', about: 'A small shell inspired by bash.', code: ['$ ls | grep .c', '$ echo $?'] },
  { name: 'NetPractice', kind: 'infra', tag: 'Network', about: 'TCP/IP addressing, subnetting and routing.', code: ['192.168.1.0/26', 'mask 255.255.255.192'] },
  { name: 'cub3D', kind: 'systems', tag: 'Graphics', about: 'A raycasting 3D view in C.', code: ['rayDirX = dirX +', '  planeX * cameraX;'] },
  { name: 'CPP Modules', kind: 'systems', tag: 'C++', about: 'Object-oriented programming in C++.', code: ['template <typename T>', 'class Array;'] },
  { name: 'ft_irc', kind: 'systems', tag: 'C++', about: 'An IRC server with non-blocking I/O.', code: ['poll(fds, n, -1);', 'JOIN #1337'] },
  { name: 'Inception', kind: 'infra', tag: 'Docker', about: 'NGINX and a database run with Docker Compose.', code: ['services:', '  nginx: {build: .}'] },
  { name: 'DefendSOC', kind: 'web', tag: 'Web', about: 'Multi-tenant security platform, built by a team of 5.', code: ['@router.get("/alerts")', 'async def list_alerts()'] },
]
