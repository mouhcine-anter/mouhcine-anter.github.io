// What the large panel shows for each project. The keys match the names in projects.ts.
// The code and terminal output are illustrations. To show a real screen recording instead,
// save it in public/demos/ and add:  video: 'demos/minishell.mp4'
export type Demo = {
  file: string
  tree: string[]
  code: string
  /** Lines starting with "$ " or "> " are typed; the others appear as output. */
  run: string[]
  points: string[]
  video?: string
}

export const demos: Record<string, Demo> = {
  Libft: {
    file: 'ft_strlen.c',
    tree: ['libft.h', 'ft_strlen.c', 'ft_split.c', 'main.c', 'Makefile'],
    code: `#include "libft.h"

size_t	ft_strlen(const char *s)
{
	size_t	i;

	i = 0;
	while (s[i])
		i++;
	return (i);
}`,
    run: ['$ make', 'ar rcs libft.a *.o', '$ cc main.c libft.a -o test && ./test', 'ft_strlen("1337") = 4'],
    points: ['Strings, memory and linked lists', 'Writing a Makefile and a static library'],
  },
  ft_printf: {
    file: 'ft_printf.c',
    tree: ['ft_printf.h', 'ft_printf.c', 'ft_putnbr.c', 'main.c', 'Makefile'],
    code: `int	ft_printf(const char *fmt, ...)
{
	va_list	args;
	int		len;

	len = 0;
	va_start(args, fmt);
	while (*fmt)
	{
		if (*fmt == '%')
			len += ft_format(*++fmt, args);
		else
			len += write(1, fmt, 1);
		fmt++;
	}
	va_end(args);
	return (len);
}`,
    run: ['$ make && cc main.c libftprintf.a -o test', '$ ./test', 'Hello 1337, 42 = 0x2a'],
    points: ['Variadic functions', 'Converting numbers to different bases'],
  },
  get_next_line: {
    file: 'main.c',
    tree: ['get_next_line.h', 'get_next_line.c', 'main.c', 'file.txt'],
    code: `int	main(void)
{
	int		fd;
	char	*line;

	fd = open("file.txt", O_RDONLY);
	while ((line = get_next_line(fd)))
	{
		printf("> %s", line);
		free(line);
	}
	close(fd);
}`,
    run: ['$ cc -D BUFFER_SIZE=8 *.c -o gnl', '$ ./gnl', 'first line', 'second line', 'last line'],
    points: ['Static variables', 'Buffers and file descriptors', 'Freeing memory without leaks'],
  },
  Born2beroot: {
    file: 'monitoring.sh',
    tree: ['monitoring.sh', 'sudoers', 'sshd_config'],
    code: `#!/bin/bash
arch=$(uname -a)
cpu=$(nproc)
mem=$(free -m | awk '/Mem/ {print $3"/"$2}')
disk=$(df -h / | awk 'NR==2 {print $5}')

wall "
  Architecture: $arch
  CPU:          $cpu
  Memory (MB):  $mem
  Disk used:    $disk"`,
    run: ['$ sudo ufw status', 'Status: active', '4242/tcp   ALLOW   Anywhere', '$ bash monitoring.sh', 'CPU: 2   Memory (MB): 212/1987   Disk: 24%'],
    points: ['Users, groups and sudo rules', 'Firewall and SSH setup', 'Shell scripting'],
  },
  push_swap: {
    file: 'sort_three.c',
    tree: ['push_swap.h', 'sort_three.c', 'sort_big.c', 'moves.c', 'Makefile'],
    code: `void	sort_three(t_stack **a)
{
	t_stack	*max;

	max = find_max(*a);
	if (*a == max)
		ra(a);
	else if ((*a)->next == max)
		rra(a);
	if ((*a)->value > (*a)->next->value)
		sa(a);
}`,
    run: ['$ make', '$ ./push_swap 3 1 2', 'ra', '$ ./push_swap 2 1 3', 'sa'],
    points: ['Sorting with a limited set of moves', 'Linked lists and complexity'],
  },
  pipex: {
    file: 'pipex.c',
    tree: ['pipex.h', 'pipex.c', 'path.c', 'infile', 'Makefile'],
    code: `if (pipe(fd) == -1)
	error_exit("pipe");
pid = fork();
if (pid == 0)
{
	dup2(infile, STDIN_FILENO);
	dup2(fd[1], STDOUT_FILENO);
	close(fd[0]);
	execve(path, args, envp);
}`,
    run: ['$ make', '$ ./pipex infile "grep 42" "wc -l" outfile', '$ cat outfile', '3'],
    points: ['Processes with fork and execve', 'Pipes and redirections'],
  },
  'fract-ol': {
    file: 'mandelbrot.c',
    tree: ['fractol.h', 'main.c', 'mandelbrot.c', 'julia.c', 'Makefile'],
    code: `int	mandelbrot(double cr, double ci)
{
	double	zr;
	double	zi;
	double	tmp;
	int		i;

	zr = 0;
	zi = 0;
	i = 0;
	while (i < MAX_ITER && zr * zr + zi * zi <= 4)
	{
		tmp = zr * zr - zi * zi + cr;
		zi = 2 * zr * zi + ci;
		zr = tmp;
		i++;
	}
	return (i);
}`,
    run: ['$ make', '$ ./fractol mandelbrot', 'window 800x800 open', 'zoom x4 · iterations 120'],
    points: ['Complex numbers and iteration', 'Pixels, colors and mouse events'],
  },
  Philosophers: {
    file: 'routine.c',
    tree: ['philo.h', 'main.c', 'routine.c', 'monitor.c', 'Makefile'],
    code: `static void	eat(t_philo *p)
{
	pthread_mutex_lock(p->first_fork);
	print_state(p, "has taken a fork");
	pthread_mutex_lock(p->second_fork);
	print_state(p, "has taken a fork");
	print_state(p, "is eating");
	update_last_meal(p);
	ft_usleep(p->table->time_to_eat);
	pthread_mutex_unlock(p->second_fork);
	pthread_mutex_unlock(p->first_fork);
}`,
    run: ['$ make', '$ ./philo 5 800 200 200', '0 1 has taken a fork', '0 1 has taken a fork', '0 1 is eating', '0 3 is eating', '200 1 is sleeping', '200 2 is eating'],
    points: ['Threads and mutexes', 'Avoiding deadlock and starvation', 'Precise timing'],
  },
  minishell: {
    file: 'executor.c',
    tree: ['minishell.h', 'lexer.c', 'parser.c', 'executor.c', 'builtins.c'],
    code: `int	execute(t_cmd *cmd, t_env *env)
{
	if (!cmd->next && is_builtin(cmd->args[0]))
		return (run_builtin(cmd, env));
	while (cmd)
	{
		spawn(cmd, env);
		cmd = cmd->next;
	}
	return (wait_all());
}`,
    run: ['$ ./minishell', '> echo "hello 1337" | wc -w', '2', '> export NAME=42 && echo $NAME', '42'],
    points: ['Parsing a command line', 'Processes, pipes and signals'],
  },
  NetPractice: {
    file: 'level.json',
    tree: ['level.json', 'notes.md'],
    code: `{
  "host_A": { "ip": "192.168.1.10", "mask": "/26" },
  "router": { "ip": "192.168.1.62", "mask": "/26" },
  "route":  { "dest": "default", "via": "192.168.1.62" }
}`,
    run: ['$ ipcalc 192.168.1.10/26', 'Network:   192.168.1.0/26', 'Broadcast: 192.168.1.63', 'Hosts:     62'],
    points: ['IP addresses and subnet masks', 'Routing between networks'],
  },
  cub3D: {
    file: 'raycast.c',
    tree: ['cub3d.h', 'parse.c', 'raycast.c', 'draw.c', 'map.cub'],
    code: `while (x < WIDTH)
{
	camera_x = 2 * x / (double)WIDTH - 1;
	ray.x = dir.x + plane.x * camera_x;
	ray.y = dir.y + plane.y * camera_x;
	dist = cast_ray(game, ray);
	draw_column(game, x, HEIGHT / dist);
	x++;
}`,
    run: ['$ make', '$ ./cub3D map.cub', 'textures loaded', 'window 1280x720 open'],
    points: ['Raycasting', 'Vectors and trigonometry', 'Parsing a configuration file'],
  },
  'CPP Modules': {
    file: 'Array.hpp',
    tree: ['ex00', 'ex01', 'Array.hpp', 'main.cpp', 'Makefile'],
    code: `template <typename T>
class Array
{
public:
	Array(unsigned int n) : _data(new T[n]), _size(n) {}
	~Array() { delete[] _data; }
	T &operator[](unsigned int i)
	{
		if (i >= _size)
			throw std::out_of_range("index");
		return _data[i];
	}
private:
	T				*_data;
	unsigned int	_size;
};`,
    run: ['$ make && ./array', 'a[0] = 42', 'caught: index'],
    points: ['Classes, inheritance and polymorphism', 'Templates and the STL', 'Exceptions'],
  },
  ft_irc: {
    file: 'Server.cpp',
    tree: ['Server.hpp', 'Server.cpp', 'Client.cpp', 'Channel.cpp', 'Makefile'],
    code: `void Server::run()
{
	while (_running)
	{
		if (poll(&_fds[0], _fds.size(), -1) < 0)
			break;
		for (size_t i = 0; i < _fds.size(); ++i)
		{
			if (!(_fds[i].revents & POLLIN))
				continue;
			if (_fds[i].fd == _listener)
				acceptClient();
			else
				readFrom(_fds[i].fd);
		}
	}
}`,
    run: ['$ ./ircserv 6667 secret &', '$ nc localhost 6667', '> PASS secret', '> NICK mouhcine', '> JOIN #1337', ':mouhcine JOIN #1337'],
    points: ['Sockets and the IRC protocol', 'Non-blocking I/O with many clients'],
  },
  Inception: {
    file: 'docker-compose.yml',
    tree: ['docker-compose.yml', 'nginx/Dockerfile', 'mariadb/Dockerfile', '.env'],
    code: `services:
  nginx:
    build: ./nginx
    ports: ["443:443"]
    depends_on: [wordpress]
  wordpress:
    build: ./wordpress
    volumes: [web:/var/www/html]
  mariadb:
    build: ./mariadb
    volumes: [db:/var/lib/mysql]
volumes:
  web:
  db:`,
    run: ['$ docker compose up -d --build', 'Container mariadb    Started', 'Container wordpress  Started', 'Container nginx      Started'],
    points: ['One Dockerfile per service', 'Networks and persistent volumes', 'TLS with NGINX'],
  },
  DefendSOC: {
    file: 'alerts.py',
    tree: ['api/alerts.py', 'api/auth.py', 'web/Alerts.tsx', 'docker-compose.yml', 'nginx.conf'],
    code: `@router.get("/alerts")
def list_alerts(
    page: int = 1,
    user: User = Depends(current_user),
    db: Session = Depends(get_db),
):
    query = (
        select(Alert)
        .where(Alert.workspace_id == user.workspace_id)
        .order_by(Alert.created_at.desc())
        .offset((page - 1) * 20)
        .limit(20)
    )
    return db.exec(query).all()`,
    run: ['$ docker compose up -d', '$ curl -sk https://localhost/api/alerts', '401 Unauthorized', '$ curl -sk -b session.txt https://localhost/api/alerts', '200 OK  [ 20 alerts from this workspace ]'],
    points: ['REST APIs with FastAPI and PostgreSQL', 'Access control per workspace', 'React dashboard with live updates'],
  },
}
