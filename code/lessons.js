/* Code Atlas course data. Body HTML uses {{n}} to place example n. */
window.COURSE = {
modules: [
  {id:'found', t:'How computers work', short:'Machine', d:'From electricity to bits, logic gates, the CPU and the operating system. The layer under everything else.'},
  {id:'py', t:'Programming in Python', short:'Python', d:'Write real programs: variables, decisions, loops, lists, functions, dictionaries, errors, files and classes.'},
  {id:'algo', t:'Algorithms & data structures', short:'Algorithms', d:'How to measure speed, search, sort, recurse, and organise data so programs stay fast as they grow.'},
  {id:'net', t:'Networks & the internet', short:'Network', d:'IP addresses, ports, TCP, DNS, HTTP and TLS: what really happens between your screen and a server.'},
  {id:'linux', t:'Linux & the command line', short:'Linux', d:'The shell, the file system and permissions: the tools every engineer and security professional lives in.'},
  {id:'sec', t:'Cybersecurity', short:'Security', d:'Think like an attacker, build like a defender: hashing, cryptography, the OWASP Top 10, SQL injection, XSS and access control.'}
],
lessons: [

/* ===================== MODULE: HOW COMPUTERS WORK ===================== */
{id:'f-what', m:'found', t:'What a computer really is', min:15,
body:`<p>A computer is a machine that does four things, billions of times per second: <b>take input</b>, <b>process</b> it, <b>store</b> results and <b>produce output</b>. Everything you have ever seen a computer do, from games to AI, is built from those four actions.</p>
<h3>Hardware and software</h3>
<p><b>Hardware</b> is the physical machine: the processor (CPU), memory (RAM), storage (SSD), screen, keyboard and network card. <b>Software</b> is <i>information</i>: a list of instructions and data, stored as patterns of electric charge. The same hardware running different software becomes a completely different machine: a calculator, a camera, a web server.</p>
<p>That idea, one <i>general-purpose</i> machine that becomes whatever its instructions describe, was worked out mathematically by Alan Turing in 1936, before any electronic computer existed. It is called a <b>universal machine</b>, and it is the foundation of the whole field.</p>
<h3>The tower of abstraction</h3>
<p>Nobody thinks about transistors while writing a game. Computer science is organised in layers, each one hiding the details of the layer below:</p>
<ol>
<li><b>Physics:</b> electrons moving through silicon.</li>
<li><b>Transistors:</b> tiny switches, on or off. A modern chip has tens of billions.</li>
<li><b>Logic gates:</b> transistors wired to compute AND, OR, NOT.</li>
<li><b>Circuits:</b> gates combined into adders and memory cells.</li>
<li><b>CPU:</b> circuits that run <i>machine code</i>, one instruction at a time.</li>
<li><b>Operating system:</b> the program that manages hardware and runs other programs.</li>
<li><b>Programming languages:</b> human-readable code that becomes machine code.</li>
<li><b>Applications:</b> the browser you are using right now.</li>
</ol>
<p>This course walks up and down this tower. When you can explain every layer, you understand computers.</p>
{{0}}
<div class="deep"><b>Finest detail</b>A transistor in a 2020s chip is only tens of nanometres across; a human hair is about 80,000 nm wide. The CPU's clock "ticks" 3 to 5 billion times per second (3–5 GHz), and modern cores can finish several instructions per tick.</div>`,
ex:[{lang:'py', code:`temperature_c = 21                       # input: data stored in memory
temperature_f = temperature_c * 9 / 5 + 32   # process: the CPU does arithmetic
print(temperature_f)                     # output: shown on screen`}],
quiz:[
 {q:'Which is software?', o:['The RAM chip','A list of instructions stored as electric charge','The keyboard','The screen'], a:1, why:'Software is information: instructions and data. Everything else listed is physical hardware.'},
 {q:'What does "abstraction" mean in computing?', o:['Making code shorter','Hiding the details of a lower layer behind a simpler interface','Deleting old code','Drawing diagrams'], a:1, why:'Each layer hides the one below, so you can write Python without thinking about transistors.'},
 {q:'Who described the universal machine in 1936?', o:['Bill Gates','Ada Lovelace','Alan Turing','Linus Torvalds'], a:2, why:'Alan Turing described it in his 1936 paper on computable numbers.'}
],
tasks:[{t:'Boiling point', d:'Change the program so it converts <b>100</b> °C instead of 21. It should print <code>212.0</code>.', start:`temperature_c = 21
temperature_f = temperature_c * 9 / 5 + 32
print(temperature_f)`, tests:[{in:'', out:'212.0'}], hint:'Only the first line needs to change.', sol:`temperature_c = 100
temperature_f = temperature_c * 9 / 5 + 32
print(temperature_f)`}]
},

{id:'f-binary', m:'found', t:'Bits, bytes and binary', min:20,
body:`<p>Inside a computer, everything is stored as <b>bits</b>: a single value that is either <b>0</b> or <b>1</b>. Physically, a bit might be a low or high voltage, or a charged or empty memory cell.</p>
<h3>Why only two values?</h3>
<p>Electronics are noisy. Telling "on" from "off" is easy and reliable even with interference. Telling apart ten voltage levels would be fragile. So computers count in <b>base 2</b>.</p>
<h3>Place values</h3>
<p>In decimal each position is worth 10× the one to its right (1, 10, 100…). In binary each position is worth <b>2×</b>:</p>
<pre class="plain">128  64  32  16   8   4   2   1
  0   1   1   0   0   1   0   0   = 64 + 32 + 4 = 100</pre>
<p><b>Decimal → binary:</b> go left to right. If the place value fits into what is left, write 1 and subtract it; otherwise write 0. Always add the bits back up to check.</p>
<h3>Units</h3>
<ul>
<li><b>Bit</b>: one 0 or 1. <b>Nibble</b>: 4 bits. <b>Byte</b>: 8 bits.</li>
<li><i>n</i> bits give <b>2<sup>n</sup></b> different patterns, so they can count from 0 to <b>2<sup>n</sup> − 1</b>. One byte = 0–255.</li>
<li>Kilobyte (kB) = 1,000 bytes; kibibyte (KiB) = 1,024 bytes. Operating systems often mix these up, which is why a "1 TB" drive shows as about 931 GiB.</li>
</ul>
{{0}}
<div class="deep"><b>Finest detail: negative numbers</b>Computers store negative integers using <b>two's complement</b>: flip every bit and add 1. In 8 bits, −1 is <code>11111111</code> and the range is −128 to 127. If you add 1 to 127 in an 8-bit signed integer, it wraps around to −128. That is called <b>integer overflow</b>.</div>
<div class="sec"><b>Security angle</b>Integer overflows are a real class of vulnerability. If a C program computes a buffer size that wraps to a tiny number, it may copy far more data than the buffer holds. Python integers never overflow; they just grow.</div>`,
ex:[{lang:'py', code:`print(bin(100))            # 0b1100100  (0b means "binary follows")
print(int("01100100", 2))  # 100: read a string as base 2
print(format(5, "08b"))    # 00000101: 8 digits, padded with zeros
print(2 ** 8 - 1)          # 255: biggest number in one byte

for bits in [1, 4, 8, 16, 32, 64]:
    print(bits, "bits can count up to", 2 ** bits - 1)`}],
quiz:[
 {q:'What is 1010 in decimal?', o:['8','10','12','1010'], a:1, why:'8 + 0 + 2 + 0 = 10.'},
 {q:'What is the biggest number 4 bits can hold?', o:['4','16','15','32'], a:2, why:'2⁴ − 1 = 15, which is 1111.'},
 {q:'How many different values can one byte represent?', o:['255','256','8','1024'], a:1, why:'2⁸ = 256 values, from 0 to 255.'},
 {q:'200 in 8-bit binary is…', o:['11001000','11000100','10101000','11100000'], a:0, why:'128 + 64 + 8 = 200 → 11001000.'}
],
tasks:[{t:'Binary printer', d:'Read a whole number from <code>input()</code> (0–255) and print it as an 8-bit binary number. For 5 print <code>00000101</code>.', start:`n = int(input())
# print n as 8-bit binary here
`, tests:[{in:'5', out:'00000101'},{in:'200', out:'11001000'},{in:'255', out:'11111111'},{in:'0', out:'00000000'}], hint:'Look at the format(…, "08b") example above.', sol:`n = int(input())
print(format(n, "08b"))`}]
},

{id:'f-hex', m:'found', t:'Hexadecimal and text encoding', min:20,
body:`<p>Long binary numbers are hard for humans to read. <b>Hexadecimal</b> (base 16) is the shorthand: digits 0–9 then A–F (A=10 … F=15). One hex digit is exactly <b>4 bits</b>, so one byte is exactly <b>two</b> hex digits.</p>
<pre class="plain">binary   1111 1111   0010 1010
hex         F    F      2    A
decimal   255             42</pre>
<p>You will see hex everywhere: colours (<code>#FF0000</code> is red: FF red, 00 green, 00 blue), memory addresses (<code>0x7ffe3a10</code>), MAC addresses, hashes and network packet dumps. Programmers write <code>0x</code> in front to mean "hex follows".</p>
<h3>How text becomes numbers</h3>
<p>Computers only store numbers, so every character gets a number. <b>ASCII</b> (1963) used 7 bits for 128 characters: <code>A</code> = 65, <code>a</code> = 97, <code>0</code> = 48, space = 32.</p>
<p>ASCII cannot store é, 中 or 🙂. <b>Unicode</b> gives every character in every writing system a <i>code point</i> (over 150,000 so far). <b>UTF-8</b> is the way most of the web stores those code points as bytes. ASCII characters take 1 byte, accented letters 2, most Asian scripts 3, emoji 4. Because UTF-8 is backwards-compatible with ASCII, it won.</p>
{{0}}
<div class="deep"><b>Finest detail</b>Upper and lower case letters differ by exactly 32, a single bit (0b00100000). <code>A</code> = 01000001, <code>a</code> = 01100001. Early programmers switched case by flipping that one bit.</div>
<div class="sec"><b>Security angle</b>Encoding tricks are classic attack tools: attackers hide payloads using URL encoding (<code>%3C</code> for <code>&lt;</code>), Unicode look-alike characters (Cyrillic "а" vs Latin "a" in fake domains), or double encoding to slip past filters.</div>`,
ex:[{lang:'py', code:`print(hex(255))          # 0xff
print(int("2A", 16))     # 42
print(ord("A"))          # 65: character -> code point
print(chr(97))           # a: code point -> character
print("é".encode("utf-8"))   # b'\\xc3\\xa9': two bytes
print(len("🙂".encode("utf-8")))  # 4 bytes for one emoji`}],
quiz:[
 {q:'How many bits does one hex digit represent?', o:['2','4','8','16'], a:1, why:'16 = 2⁴, so one hex digit = 4 bits.'},
 {q:'What is 0xFF in decimal?', o:['15','16','255','256'], a:2, why:'F = 15, so 15 × 16 + 15 = 255.'},
 {q:'Why did UTF-8 become the standard?', o:['It is the smallest for every language','It can encode every Unicode character and is backwards-compatible with ASCII','It was the first encoding','It encrypts text'], a:1, why:'All Unicode, plus old ASCII text is already valid UTF-8.'}
],
tasks:[{t:'Character codes', d:'Read a word with <code>input()</code> and print the code point of each character on one line, separated by spaces. <code>Hi</code> → <code>72 105</code>.', start:`word = input()
`, tests:[{in:'Hi', out:'72 105'},{in:'CS', out:'67 83'},{in:'a1', out:'97 49'}], hint:'Loop over the word, collect ord(ch) values in a list, then print(*codes) or " ".join(...).', sol:`word = input()
codes = []
for ch in word:
    codes.append(str(ord(ch)))
print(" ".join(codes))`}]
},

{id:'f-logic', m:'found', t:'Logic gates and Boolean algebra', min:25,
body:`<p>A <b>logic gate</b> takes one or two bits in and gives one bit out. Gates are built from a handful of transistors, and <i>everything</i> a CPU does is built from gates.</p>
<table class="stack"><thead><tr><th>Gate</th><th>Output is 1 when…</th><th>Python</th></tr></thead><tbody>
<tr><td>NOT</td><td>the input is 0</td><td><code>not a</code></td></tr>
<tr><td>AND</td><td>both inputs are 1</td><td><code>a and b</code></td></tr>
<tr><td>OR</td><td>at least one input is 1</td><td><code>a or b</code></td></tr>
<tr><td>XOR</td><td>exactly one input is 1</td><td><code>a ^ b</code></td></tr>
<tr><td>NAND</td><td>not both are 1</td><td><code>not (a and b)</code></td></tr>
</tbody></table>
<h3>NAND is universal</h3>
<p>Every other gate can be built from NAND gates alone. <code>NOT a = NAND(a, a)</code>. <code>AND = NOT(NAND)</code>. So in principle, a whole computer can be built from one kind of gate. The free course <a href="https://www.nand2tetris.org" target="_blank" rel="noopener">Nand2Tetris</a> has you do exactly that.</p>
<h3>Gates that add</h3>
<p>Adding two bits: 0+0=0, 0+1=1, 1+0=1, 1+1=10 (0, carry 1). Look closely: the <b>sum</b> bit is <code>A XOR B</code> and the <b>carry</b> bit is <code>A AND B</code>. That two-gate circuit is a <b>half adder</b>. Chain full adders (which also accept an incoming carry) side by side and you get a circuit that adds 64-bit numbers. That is the heart of the CPU's arithmetic unit.</p>
{{0}}
<div class="deep"><b>Finest detail</b>De Morgan's laws let you rewrite logic: <code>not (a and b) == (not a) or (not b)</code> and <code>not (a or b) == (not a) and (not b)</code>. Engineers use them to simplify circuits; programmers use them to simplify if-statements.</div>`,
ex:[{lang:'py', code:`print("A B | AND OR XOR")
for a in [0, 1]:
    for b in [0, 1]:
        print(a, b, "|", a & b, "  ", a | b, " ", a ^ b)`}],
quiz:[
 {q:'XOR outputs 1 when…', o:['both inputs are 1','exactly one input is 1','both inputs are 0','always'], a:1, why:'XOR = exclusive or: one or the other, not both.'},
 {q:'A half adder\'s carry bit is computed with…', o:['OR','XOR','AND','NOT'], a:2, why:'You only carry when both bits are 1: AND.'},
 {q:'Why is NAND called universal?', o:['It is the fastest gate','Every other gate can be built from it','It never outputs 0','It works with any voltage'], a:1, why:'NOT, AND, OR and XOR can all be made from NAND gates.'}
],
tasks:[{t:'Build a half adder', d:'Write <code>half_adder(a, b)</code> that returns a tuple <code>(sum, carry)</code> for bits a and b. Try to use only <code>and</code>, <code>or</code>, <code>not</code>, as if you only had gates.', start:`def half_adder(a, b):
    total = 0   # replace with logic
    carry = 0   # replace with logic
    return (total, carry)

print(half_adder(1, 1))
`, check:`for a in (0, 1):
    for b in (0, 1):
        s, c = half_adder(a, b)
        assert int(s) == (a + b) % 2, f"sum wrong for {a}+{b}: got {int(s)}"
        assert int(c) == (a + b) // 2, f"carry wrong for {a}+{b}: got {int(c)}"`, hint:'XOR can be written as (a or b) and not (a and b).', sol:`def half_adder(a, b):
    total = (a or b) and not (a and b)
    carry = a and b
    return (int(total), int(carry))

print(half_adder(1, 1))`}]
},

{id:'f-cpu', m:'found', t:'The CPU, memory and the fetch–decode–execute cycle', min:25,
body:`<p>The <b>CPU</b> (central processing unit) is the part that actually runs instructions. Its main parts:</p>
<ul>
<li><b>Registers:</b> a few tiny, ultra-fast storage slots inside the CPU (a 64-bit CPU has registers that hold 64 bits).</li>
<li><b>ALU</b> (arithmetic logic unit): the adders and gates from the last lesson, doing math and comparisons.</li>
<li><b>Control unit:</b> reads instructions and tells the other parts what to do.</li>
<li><b>Program counter (PC):</b> a register holding the address of the next instruction.</li>
</ul>
<h3>The cycle</h3>
<p>Forever, billions of times per second, the CPU repeats: <b>Fetch</b> the instruction at the PC from memory → <b>Decode</b> what it means → <b>Execute</b> it → move the PC on. A jump instruction just changes the PC, which is how loops and if-statements work at the hardware level.</p>
<h3>The memory hierarchy</h3>
<p>Fast memory is expensive and small; big memory is slow. Rough times to fetch data:</p>
<table class="stack"><thead><tr><th>Where</th><th>Typical size</th><th>Time</th></tr></thead><tbody>
<tr><td>Register</td><td>bytes</td><td>&lt; 1 ns</td></tr>
<tr><td>L1 cache</td><td>~64 KB per core</td><td>~1 ns</td></tr>
<tr><td>L2 / L3 cache</td><td>MBs</td><td>4–40 ns</td></tr>
<tr><td>RAM</td><td>GBs</td><td>~100 ns</td></tr>
<tr><td>SSD</td><td>TBs</td><td>~20–100 µs</td></tr>
<tr><td>Network, across the world</td><td>—</td><td>~150 ms</td></tr>
</tbody></table>
<p>If 1 ns were 1 second, RAM would take almost 2 minutes and a trip across the internet would take almost 5 years. That is why caches exist, and why "keep data close" is a core performance rule.</p>
<p>The program below is a working toy CPU. Read it slowly: it is the real cycle in miniature.</p>
{{0}}
<div class="deep"><b>Finest detail</b>Real CPUs cheat brilliantly: <b>pipelining</b> overlaps the stages of several instructions, <b>out-of-order execution</b> runs later instructions early when they don't depend on earlier ones, and <b>branch prediction</b> guesses which way an if will go before it is known.</div>
<div class="sec"><b>Security angle</b>Those speed tricks caused the Spectre and Meltdown vulnerabilities (2018): by timing the cache after mispredicted branches, attackers could read memory they were never allowed to see.</div>`,
ex:[{lang:'py', code:`program = [
    ("LOAD", "A", 7),      # put 7 in register A
    ("LOAD", "B", 5),      # put 5 in register B
    ("ADD", "A", "B"),     # A = A + B
    ("PRINT", "A"),
    ("HALT",),
]
registers = {"A": 0, "B": 0}
pc = 0                                 # program counter

while True:
    instruction = program[pc]          # FETCH
    op = instruction[0]                # DECODE
    pc += 1
    if op == "LOAD":                   # EXECUTE
        registers[instruction[1]] = instruction[2]
    elif op == "ADD":
        registers[instruction[1]] += registers[instruction[2]]
    elif op == "PRINT":
        print(registers[instruction[1]])
    elif op == "HALT":
        break`}],
quiz:[
 {q:'What does the program counter hold?', o:['The number of programs running','The address of the next instruction','The result of the last addition','The clock speed'], a:1, why:'The PC points at the next instruction to fetch.'},
 {q:'Which is fastest?', o:['RAM','SSD','L1 cache','Network'], a:2, why:'L1 cache is on the CPU core itself, about 1 ns away.'},
 {q:'At the hardware level, a loop is made with…', o:['a jump instruction that changes the PC','a special loop chip','the operating system','RAM'], a:0, why:'Jumping back to an earlier address repeats instructions.'}
],
tasks:[{t:'Teach the CPU to subtract', d:'The program uses a <code>SUB</code> instruction the CPU does not understand yet. Add it, so <code>SUB A B</code> means A = A − B. The program should print <code>12</code>.', start:`program = [
    ("LOAD", "A", 20),
    ("LOAD", "B", 8),
    ("SUB", "A", "B"),
    ("PRINT", "A"),
    ("HALT",),
]
registers = {"A": 0, "B": 0}
pc = 0
while True:
    instruction = program[pc]
    op = instruction[0]
    pc += 1
    if op == "LOAD":
        registers[instruction[1]] = instruction[2]
    elif op == "ADD":
        registers[instruction[1]] += registers[instruction[2]]
    elif op == "PRINT":
        print(registers[instruction[1]])
    elif op == "HALT":
        break
`, tests:[{in:'', out:'12'}], hint:'Copy the ADD branch and change += to -=.', sol:`program = [
    ("LOAD", "A", 20),
    ("LOAD", "B", 8),
    ("SUB", "A", "B"),
    ("PRINT", "A"),
    ("HALT",),
]
registers = {"A": 0, "B": 0}
pc = 0
while True:
    instruction = program[pc]
    op = instruction[0]
    pc += 1
    if op == "LOAD":
        registers[instruction[1]] = instruction[2]
    elif op == "ADD":
        registers[instruction[1]] += registers[instruction[2]]
    elif op == "SUB":
        registers[instruction[1]] -= registers[instruction[2]]
    elif op == "PRINT":
        print(registers[instruction[1]])
    elif op == "HALT":
        break`}]
},

{id:'f-run', m:'found', t:'How code becomes a running program', min:20,
body:`<p>The CPU only understands <b>machine code</b>: binary instructions specific to its architecture (x86-64 in most PCs, ARM in phones and Apple Silicon). Every programming language needs a way to get from human-readable text to that.</p>
<h3>Three routes</h3>
<ul>
<li><b>Compiled</b> (C, C++, Rust, Go): a <b>compiler</b> translates the whole program to machine code <i>before</i> it runs, producing an executable file. Fast to run; must be recompiled for each kind of CPU.</li>
<li><b>Interpreted</b>: an <b>interpreter</b> (itself a compiled program) reads your code and carries it out step by step.</li>
<li><b>Bytecode + virtual machine</b> (Python, Java, C#, Lua): code is compiled to a simpler, portable <b>bytecode</b>, which a virtual machine executes. Many VMs add a <b>JIT</b> (just-in-time) compiler that turns hot code into machine code while the program runs. JavaScript engines like V8 do this.</li>
</ul>
<p>Python (the CPython version) is the third kind: your <code>.py</code> file is compiled to bytecode (sometimes cached as <code>.pyc</code> files), then the Python VM runs it. You can look at the bytecode yourself:</p>
{{0}}
<h3>Assembly</h3>
<p><b>Assembly language</b> is machine code written with readable names: <code>mov eax, 5</code>, <code>add eax, ebx</code>. An <b>assembler</b> converts it 1-to-1 into binary. Compilers for C usually go source → assembly → machine code. Reading assembly is a core skill in reverse engineering and exploit development.</p>
<div class="deep"><b>Finest detail</b>The Python in this website is Pyodide: CPython compiled to <b>WebAssembly</b>, a portable bytecode that browsers JIT-compile to your device's real machine code. So right now there are three translation layers between your code and the CPU.</div>`,
ex:[{lang:'py', code:`import dis

def add(a, b):
    return a + b

dis.dis(add)   # show the bytecode Python made from this function`}],
quiz:[
 {q:'What does a compiler do?', o:['Runs code line by line','Translates the whole program into another form, usually machine code, before it runs','Finds bugs automatically','Connects to the internet'], a:1, why:'Compilers translate ahead of time.'},
 {q:'How does standard Python (CPython) run your code?', o:['Compiles straight to machine code','Compiles to bytecode, then a virtual machine runs it','The CPU reads .py files directly','It sends it to a server'], a:1, why:'Source → bytecode → Python VM.'},
 {q:'Assembly language is…', o:['A human-readable form of machine code','A Python library','A type of database','How computers are built in factories'], a:0, why:'Each assembly instruction maps to one machine instruction.'}
]},

{id:'f-os', m:'found', t:'Operating systems, processes and memory', min:20,
body:`<p>The <b>operating system</b> (Windows, macOS, Linux, Android, iOS) is the program that manages the hardware and lets many other programs share it safely. Its core is the <b>kernel</b>.</p>
<h3>Kernel mode and user mode</h3>
<p>The CPU has privilege levels. The kernel runs in <b>kernel mode</b> and can touch any hardware. Your apps run in <b>user mode</b> and cannot. To read a file or send a network packet, an app asks the kernel through a <b>system call</b> (syscall), such as <code>open</code>, <code>read</code>, <code>write</code> or <code>connect</code>.</p>
<h3>Processes and threads</h3>
<ul>
<li>A <b>process</b> is a running program with its own private memory. Your browser tabs are often separate processes.</li>
<li>A <b>thread</b> is a line of execution inside a process. Threads in the same process share memory.</li>
<li>The <b>scheduler</b> switches the CPU between threads many times per second, so dozens of programs appear to run at once.</li>
</ul>
<h3>Virtual memory</h3>
<p>Each process sees its own fake address space, starting near 0. The CPU's memory management unit translates those <b>virtual addresses</b> into real RAM addresses using <b>page tables</b> the kernel controls. That gives every process isolation: a bug in one program cannot overwrite another. When RAM fills up, the OS moves rarely-used pages out to disk (swap).</p>
<h3>File systems</h3>
<p>A disk is just billions of numbered blocks. The <b>file system</b> (NTFS, APFS, ext4) organises them into named files and folders, with metadata like size, owner and permissions.</p>
<div class="sec"><b>Security angle</b>The boundary between user mode and kernel mode is one of the most important security walls in computing. <b>Privilege escalation</b> exploits try to cross it: start as a normal user, end with kernel or administrator control. Process isolation is why one malicious tab cannot easily read your banking tab.</div>
<div class="deep"><b>Finest detail</b>Python's <code>open("notes.txt")</code> eventually becomes an <code>openat</code> syscall on Linux. The tool <code>strace</code> shows every syscall a program makes, a favourite trick of both debuggers and malware analysts.</div>`,
quiz:[
 {q:'How does a normal app read a file?', o:['It reads the disk directly','It asks the kernel with a system call','It uses the BIOS','It copies the whole disk to RAM'], a:1, why:'User-mode programs must go through the kernel via syscalls.'},
 {q:'What is the difference between a process and a thread?', o:['No difference','A process has its own memory; threads inside a process share memory','Threads are faster processes on another computer','Processes are only for games'], a:1, why:'Processes are isolated; threads share their process memory.'},
 {q:'What does virtual memory give each process?', o:['More CPU speed','Its own isolated address space','Internet access','A bigger screen'], a:1, why:'Address translation isolates processes from each other.'}
]},

/* ===================== MODULE: PYTHON ===================== */
{id:'p-start', m:'py', t:'Your first program: print, comments and errors', min:15,
body:`<p>A Python program is a text file of instructions that run <b>top to bottom</b>, one line at a time.</p>
{{0}}
<ul>
<li><code>print()</code> is a <b>function</b>: a named piece of code you call with parentheses. Whatever you put inside gets shown.</li>
<li>Text in quotes is a <b>string</b>. Single and double quotes both work; just match them.</li>
<li>Give <code>print</code> several values separated by commas and it puts a space between them.</li>
<li><code>#</code> starts a <b>comment</b>: a note for humans that Python ignores.</li>
</ul>
<h3>Errors are messages, not failures</h3>
<p>Every programmer sees errors all day. Run this broken code and read what Python says:</p>
{{1}}
<p>Read errors <b>from the bottom up</b>. The last line names the error type (<code>NameError</code>) and the reason. Above it, Python gives the <b>line number</b>. Python is case-sensitive, so <code>Print</code> and <code>print</code> are different names.</p>
<div class="deep"><b>Finest detail</b><code>print</code> has optional settings: <code>sep</code> (what goes between values, default a space) and <code>end</code> (what goes after, default a newline <code>"\\n"</code>). <code>print("a", "b", sep="-", end="!")</code> prints <code>a-b!</code> with no newline.</div>`,
ex:[{lang:'py', code:`# My first program
print("Hello, world!")
print("2 + 2 =", 2 + 2)
print('Single quotes work too')`},{lang:'py', code:`print("this line works")
Print("this one does not")`}],
quiz:[
 {q:'What does a # do in Python?', o:['Makes a number','Starts a comment that Python ignores','Prints a hashtag','Ends the program'], a:1, why:'Everything after # on that line is a comment.'},
 {q:'Where should you start reading an error message?', o:['The top','The bottom line, then the line number above it','The middle','You should not read errors'], a:1, why:'The last line says what went wrong; the traceback above says where.'},
 {q:'What does print("a", "b") show?', o:['ab','a b','"a" "b"','a,b'], a:1, why:'Comma-separated values are joined with a space.'}
],
tasks:[{t:'Two lines', d:'Print exactly two lines:<br><code>Hello, world!</code><br><code>I am learning CS.</code>', start:`# your code here
`, tests:[{in:'', out:'Hello, world!\nI am learning CS.'}], hint:'Two print calls. Check every character, including the full stop.', sol:`print("Hello, world!")
print("I am learning CS.")`}]
},

{id:'p-vars', m:'py', t:'Variables and types', min:20,
body:`<p>A <b>variable</b> is a name that refers to a value stored in memory. You create one with <code>=</code>, the <b>assignment</b> operator, which means "store the right side under the name on the left". It does <i>not</i> mean "equals" as in maths.</p>
{{0}}
<h3>The basic types</h3>
<table class="stack"><thead><tr><th>Type</th><th>Example</th><th>Meaning</th></tr></thead><tbody>
<tr><td><code>int</code></td><td><code>42</code>, <code>-7</code></td><td>Whole numbers, any size</td></tr>
<tr><td><code>float</code></td><td><code>3.14</code>, <code>2.0</code></td><td>Numbers with a decimal point</td></tr>
<tr><td><code>str</code></td><td><code>"hello"</code></td><td>Text (a string of characters)</td></tr>
<tr><td><code>bool</code></td><td><code>True</code>, <code>False</code></td><td>Yes or no</td></tr>
<tr><td><code>NoneType</code></td><td><code>None</code></td><td>"Nothing here"</td></tr>
</tbody></table>
<p>Python is <b>dynamically typed</b>: a variable can hold any type, and <code>type(x)</code> tells you what it holds right now. <code>"5"</code> (a string) and <code>5</code> (an int) are completely different things.</p>
<h3>Naming rules</h3>
<ul><li>Letters, digits and <code>_</code>; cannot start with a digit; case-sensitive (<code>Age</code> ≠ <code>age</code>).</li>
<li>Python style is <b>snake_case</b>: <code>high_score</code>, not <code>HighScore</code>.</li>
<li>Choose names that explain meaning: <code>seconds_left</code> beats <code>x</code>.</li></ul>
<div class="deep"><b>Finest detail</b>In Python, variables are <b>labels on objects</b>, not boxes. <code>a = [1]; b = a</code> puts two labels on the <i>same</i> list. <code>id(a) == id(b)</code> is True. This matters a lot when you reach lists.</div>`,
ex:[{lang:'py', code:`age = 15
name = "Ada"
height = 1.62
is_student = True

print(name, "is", age)
print(type(age), type(name), type(height), type(is_student))

age = age + 1          # read age, add 1, store the result back in age
print("Next year:", age)

a, b = 1, 2
a, b = b, a            # swap in one line
print(a, b)`}],
quiz:[
 {q:'What does x = x + 1 do?', o:['It is an error: x cannot equal x + 1','Reads x, adds 1, stores the result back in x','Compares x with x + 1','Creates a second x'], a:1, why:'= is assignment: compute the right side, then store it.'},
 {q:'What is type("42")?', o:['int','float','str','bool'], a:2, why:'Anything in quotes is a string, even digits.'},
 {q:'Which is a valid variable name?', o:['2nd_place','high-score','high_score','class'], a:2, why:'No leading digit, no hyphens, and class is a reserved keyword.'}
],
tasks:[{t:'Swap the words', d:'Read two words (one per line) with <code>input()</code> and print them in reverse order on one line. <code>cat</code>, <code>dog</code> → <code>dog cat</code>.', start:`first = input()
second = input()
`, tests:[{in:'cat\ndog', out:'dog cat'},{in:'hello\nworld', out:'world hello'}], hint:'print(second, first)', sol:`first = input()
second = input()
print(second, first)`}]
},

{id:'p-ops', m:'py', t:'Operators and expressions', min:20,
body:`<table class="stack"><thead><tr><th>Operator</th><th>Meaning</th><th>Example</th></tr></thead><tbody>
<tr><td><code>+ - *</code></td><td>add, subtract, multiply</td><td><code>3 * 4</code> → 12</td></tr>
<tr><td><code>/</code></td><td>divide (always a float)</td><td><code>7 / 2</code> → 3.5</td></tr>
<tr><td><code>//</code></td><td>floor division (round down)</td><td><code>7 // 2</code> → 3</td></tr>
<tr><td><code>%</code></td><td>remainder (modulo)</td><td><code>7 % 2</code> → 1</td></tr>
<tr><td><code>**</code></td><td>power</td><td><code>2 ** 10</code> → 1024</td></tr>
</tbody></table>
<p><b>Precedence</b> works like maths: <code>**</code> first, then <code>* / // %</code>, then <code>+ -</code>. Use parentheses whenever it helps readability.</p>
<h3><code>=</code> vs <code>==</code></h3>
<p><code>=</code> <b>stores</b>. <code>==</code> <b>asks</b> "are these equal?" and gives <code>True</code> or <code>False</code>. The other comparisons are <code>!=</code> (not equal), <code>&lt; &gt; &lt;= &gt;=</code>.</p>
{{0}}
<h3>Why <code>%</code> is everywhere</h3>
<ul><li><code>n % 2 == 0</code> → n is even.</li><li>Clock arithmetic: hour 23 + 5 hours → <code>(23 + 5) % 24</code> = 4.</li><li>Splitting units: 3725 seconds → <code>3725 // 3600</code> hours, then the remainder.</li></ul>
<div class="deep"><b>Finest detail: why 0.1 + 0.2 ≠ 0.3</b>Floats are stored in binary (IEEE 754, 64 bits). 0.1 has no exact binary form, just as 1/3 has no exact decimal form, so it is stored as the nearest possible value. Never compare floats with <code>==</code>; use <code>abs(a - b) &lt; 1e-9</code> or <code>math.isclose</code>. Never store money as floats; use integer cents or the <code>decimal</code> module.</div>`,
ex:[{lang:'py', code:`print(7 / 2, 7 // 2, 7 % 2, 2 ** 10)
print(2 + 3 * 4, (2 + 3) * 4)

x = 5              # store
print(x == 5)      # ask: True
print(x != 5)      # False

score = 10
score += 5         # shorthand for score = score + 5
print(score)

print(0.1 + 0.2)          # 0.30000000000000004
print(0.1 + 0.2 == 0.3)   # False!`}],
quiz:[
 {q:'What is 17 % 5?', o:['3.4','3','2','12'], a:2, why:'17 = 3 × 5 + 2, so the remainder is 2.'},
 {q:'What is the type of 8 / 4?', o:['int','float','str','bool'], a:1, why:'/ always returns a float: 2.0.'},
 {q:'Which line asks whether x is 3?', o:['x = 3','x == 3','x := 3','x === 3'], a:1, why:'== compares; = assigns.'}
],
tasks:[{t:'Time splitter', d:'Read a number of seconds and print the hours, minutes and seconds separated by spaces. <code>3725</code> → <code>1 2 5</code>.', start:`total = int(input())
`, tests:[{in:'3725', out:'1 2 5'},{in:'59', out:'0 0 59'},{in:'86400', out:'24 0 0'},{in:'3600', out:'1 0 0'}], hint:'hours = total // 3600. Then what is left is total % 3600; split that into minutes and seconds the same way with 60.', sol:`total = int(input())
hours = total // 3600
rest = total % 3600
minutes = rest // 60
seconds = rest % 60
print(hours, minutes, seconds)`}]
},

{id:'p-strings', m:'py', t:'Strings in depth', min:25,
body:`<p>A string is a <b>sequence</b> of characters, and each one has a position called an <b>index</b>, <b>starting at 0</b>.</p>
<pre class="plain"> P  y  t  h  o  n
 0  1  2  3  4  5
-6 -5 -4 -3 -2 -1</pre>
<ul>
<li><code>s[0]</code> is the first character; <code>s[-1]</code> is the last.</li>
<li><b>Slicing</b> <code>s[start:stop]</code> takes characters from start <i>up to but not including</i> stop. <code>s[1:4]</code> → <code>"yth"</code>.</li>
<li><code>s[::-1]</code> uses a step of −1: the string reversed.</li>
<li><code>len(s)</code> is the length. The last index is always <code>len(s) - 1</code>.</li>
</ul>
{{0}}
<h3>f-strings</h3>
<p>Put <code>f</code> before the quotes and anything in <code>{ }</code> is evaluated: <code>f"{name} is {age}"</code>. Add formatting after a colon: <code>f"{price:.2f}"</code> gives 2 decimals, <code>f"{n:08b}"</code> gives 8-bit binary.</p>
<h3>Special characters</h3>
<p><code>"\\n"</code> is a newline, <code>"\\t"</code> a tab, <code>"\\\\"</code> a backslash.</p>
<div class="deep"><b>Finest detail</b>Strings are <b>immutable</b>: <code>s[0] = "J"</code> is an error. Methods like <code>.upper()</code> return a <i>new</i> string. That is why you write <code>s = s.upper()</code>, not just <code>s.upper()</code>.</div>`,
ex:[{lang:'py', code:`s = "Python"
print(s[0], s[-1], s[1:4], s[::-1], len(s))

msg = "  Hello, World  "
print(msg.strip())                  # remove outer spaces
print(msg.lower(), msg.upper())
print(msg.replace("World", "CS"))
print("World" in msg)               # True
print("a,b,c".split(","))           # ['a', 'b', 'c']
print("-".join(["x", "y", "z"]))    # x-y-z

name, price = "Laptop", 899.5
print(f"{name} costs {price:.2f}")`}],
quiz:[
 {q:'s = "code". What is s[1]?', o:['c','o','d','e'], a:1, why:'Indexes start at 0: c=0, o=1.'},
 {q:'"computer"[0:3] is…', o:['"comp"','"com"','"omp"','"compu"'], a:1, why:'Stop index 3 is excluded: indexes 0, 1, 2.'},
 {q:'Why does s.upper() alone not change s?', o:['It is a bug','Strings are immutable; upper() returns a new string','upper only works on lists','It needs an f-string'], a:1, why:'You must store the result: s = s.upper().'}
],
tasks:[{t:'Palindrome checker', d:'Read a word. Print the word reversed on the first line, then <code>True</code> if it reads the same backwards (a palindrome) or <code>False</code> if not.', start:`word = input()
`, tests:[{in:'racecar', out:'racecar\nTrue'},{in:'code', out:'edoc\nFalse'},{in:'level', out:'level\nTrue'}], hint:'reversed_word = word[::-1], then print(reversed_word == word).', sol:`word = input()
backwards = word[::-1]
print(backwards)
print(backwards == word)`}]
},

{id:'p-input', m:'py', t:'Input and type conversion', min:15,
body:`<p><code>input()</code> pauses the program, reads one line the user typed and returns it as a <b>string, always</b>. Even if they type <code>15</code>, you get <code>"15"</code>.</p>
<p>In this website, type input lines into the <b>Input</b> box before you press Run, one line per <code>input()</code> call.</p>
{{0}}
<p>To do maths, <b>convert</b> it: <code>int("15")</code> → 15, <code>float("2.5")</code> → 2.5, and <code>str(15)</code> → <code>"15"</code>. If the text is not a valid number, <code>int()</code> raises a <code>ValueError</code>. You will learn to catch that in the errors lesson.</p>
<div class="sec"><b>Security angle</b>The first rule of secure programming: <b>all input is untrusted</b>. Users, files, network packets and URLs can contain anything, including deliberately malicious data. Most of the vulnerabilities in the security module (SQL injection, XSS) happen because a program trusted input it should have checked.</div>`,
ex:[{lang:'py', stdin:'Ada\n15', code:`name = input("What is your name? ")
age_text = input("How old are you? ")
print(type(age_text))          # <class 'str'>
age = int(age_text)
print(f"Hi {name}, next year you will be {age + 1}.")
print("Wrong way:", age_text + "1")   # string joining, not maths!`}],
quiz:[
 {q:'What type does input() return?', o:['int','Whatever the user typed','str, always','float'], a:2, why:'input() always returns text.'},
 {q:'What happens with int("hello")?', o:['Returns 0','Returns None','Raises ValueError','Returns "hello"'], a:2, why:'It is not a valid integer, so Python raises ValueError.'}
],
tasks:[{t:'Ten years from now', d:'Read an age and print <code>In 10 years you will be X</code>.', start:`age = input()
`, tests:[{in:'15', out:'In 10 years you will be 25'},{in:'0', out:'In 10 years you will be 10'},{in:'90', out:'In 10 years you will be 100'}], hint:'Convert with int() before adding. An f-string makes the sentence easy.', sol:`age = int(input())
print(f"In 10 years you will be {age + 10}")`}]
},

{id:'p-if', m:'py', t:'Decisions: if, elif, else', min:20,
body:`<p>Programs make decisions with <code>if</code>. The condition is any expression that gives <code>True</code> or <code>False</code>.</p>
{{0}}
<ul>
<li>The colon <code>:</code> starts a block. The <b>indented</b> lines (4 spaces) are the block. Indentation is not decoration in Python: it <i>is</i> the structure.</li>
<li><code>elif</code> ("else if") is only checked if everything above was False. Python takes the <b>first</b> branch that matches and skips the rest, so order matters.</li>
<li>Combine conditions with <code>and</code>, <code>or</code>, <code>not</code>. Python allows chains: <code>13 &lt;= age &lt;= 19</code>.</li>
</ul>
<h3>Truthiness</h3>
<p>Any value can be used as a condition. These are "falsy": <code>False</code>, <code>0</code>, <code>0.0</code>, <code>""</code>, <code>[]</code>, <code>{}</code>, <code>None</code>. Everything else is truthy. So <code>if name:</code> means "if name is not empty".</p>
<div class="deep"><b>Finest detail: short-circuiting</b><code>and</code> stops at the first falsy value; <code>or</code> stops at the first truthy one. So <code>if x != 0 and 10 / x &gt; 2:</code> never divides by zero: when x is 0, the right side never runs.</div>`,
ex:[{lang:'py', code:`temperature = 31

if temperature > 30:
    print("Hot")
elif temperature > 15:
    print("Mild")
else:
    print("Cold")

age = 16
has_ticket = True
if age >= 12 and has_ticket:
    print("You can enter")

name = ""
if not name:
    print("Name is empty")`}],
quiz:[
 {q:'If x = 95, what prints?\nif x > 50: print("A")\nelif x > 90: print("B")', o:['A','B','A and B','Nothing'], a:0, why:'The first true branch wins; elif is skipped.'},
 {q:'Which value is truthy?', o:['0','""','[]','"0"'], a:3, why:'"0" is a non-empty string, so it is truthy.'},
 {q:'What defines a block in Python?', o:['Curly braces','Indentation','Semicolons','The word end'], a:1, why:'Python uses indentation to group code.'}
],
tasks:[{t:'Grade calculator', d:'Read a score (0–100). Print <code>A</code> for 90+, <code>B</code> for 80–89, <code>C</code> for 70–79, <code>D</code> for 60–69, otherwise <code>F</code>.', start:`score = int(input())
`, tests:[{in:'95', out:'A'},{in:'90', out:'A'},{in:'85', out:'B'},{in:'70', out:'C'},{in:'61', out:'D'},{in:'12', out:'F'}], hint:'Check from the top down: if score >= 90, elif score >= 80, …', sol:`score = int(input())
if score >= 90:
    print("A")
elif score >= 80:
    print("B")
elif score >= 70:
    print("C")
elif score >= 60:
    print("D")
else:
    print("F")`}]
},

{id:'p-loops', m:'py', t:'Loops: while and for', min:25,
body:`<p>Loops repeat code. Python has two kinds.</p>
<h3><code>while</code>: repeat as long as a condition is true</h3>
{{0}}
<p>If the condition never becomes False you get an <b>infinite loop</b>. Press <b>Stop</b> if that happens.</p>
<h3><code>for</code>: repeat once for each item</h3>
{{1}}
<h3><code>range</code> in detail</h3>
<ul>
<li><code>range(5)</code> → 0, 1, 2, 3, 4. It starts at 0 and <b>stops before</b> 5, so you get exactly 5 numbers.</li>
<li><code>range(1, 6)</code> → 1 to 5. <code>range(0, 10, 2)</code> → 0, 2, 4, 6, 8. <code>range(5, 0, -1)</code> → 5 down to 1.</li>
<li>Getting the end of a range wrong by one is the <b>off-by-one error</b>, probably the most common bug in programming.</li>
</ul>
<h3>Controlling loops</h3>
<p><code>break</code> leaves the loop immediately. <code>continue</code> skips to the next round.</p>
<div class="deep"><b>Finest detail</b>Loops can have an <code>else</code> block that runs only if the loop finished <i>without</i> hitting <code>break</code>. That is handy for searches: "loop through, break if found, else: not found".</div>`,
ex:[{lang:'py', code:`count = 3
while count > 0:
    print("Countdown:", count)
    count -= 1
print("Liftoff!")`},{lang:'py', code:`for i in range(3):
    print("Round", i)

total = 0
for n in [4, 8, 15, 16, 23, 42]:
    total += n          # the "accumulator" pattern
print("Sum:", total)

for letter in "hey":
    print(letter)

for n in range(1, 10):
    if n == 7:
        break
    if n % 2 == 0:
        continue
    print("odd:", n)`}],
quiz:[
 {q:'How many times does for i in range(3): print("hi") print?', o:['2','3','4','Forever'], a:1, why:'range(3) is 0, 1, 2: three items.'},
 {q:'What is the last number in range(2, 10, 3)?', o:['8','9','10','11'], a:0, why:'2, 5, 8. The next would be 11, which is past the stop.'},
 {q:'What does continue do?', o:['Ends the program','Leaves the loop','Skips to the next round of the loop','Repeats the current round'], a:2, why:'continue jumps straight to the next iteration.'}
],
tasks:[{t:'FizzBuzz', d:'The classic interview question. Read n. For each number from 1 to n (inclusive) print <code>Fizz</code> if divisible by 3, <code>Buzz</code> if divisible by 5, <code>FizzBuzz</code> if divisible by both, otherwise the number.', start:`n = int(input())
`, tests:[{in:'15', out:'1\n2\nFizz\n4\nBuzz\nFizz\n7\n8\nFizz\nBuzz\n11\nFizz\n13\n14\nFizzBuzz'},{in:'5', out:'1\n2\nFizz\n4\nBuzz'}], hint:'Use range(1, n + 1). Check divisible-by-15 first, or the 3 branch will catch it.', sol:`n = int(input())
for i in range(1, n + 1):
    if i % 15 == 0:
        print("FizzBuzz")
    elif i % 3 == 0:
        print("Fizz")
    elif i % 5 == 0:
        print("Buzz")
    else:
        print(i)`}]
},

{id:'p-lists', m:'py', t:'Lists', min:25,
body:`<p>A <b>list</b> stores many values in order: <code>scores = [90, 72, 85]</code>. Indexing and slicing work just like strings: <code>scores[0]</code> is 90, and the index starts at 0.</p>
{{0}}
<h3>Lists are mutable</h3>
<p>Unlike strings, lists can be changed in place: <code>scores[1] = 75</code>, <code>.append()</code>, <code>.insert()</code>, <code>.pop()</code>, <code>.remove()</code>, <code>.sort()</code>.</p>
<h3>The aliasing trap</h3>
{{1}}
<p><code>b = a</code> does <b>not</b> copy the list. It puts a second name on the <i>same</i> list. Use <code>a.copy()</code> or <code>a[:]</code> for a real copy. This single fact causes huge numbers of real bugs.</p>
<h3>List comprehensions</h3>
<p>A compact way to build lists: <code>[n * n for n in range(5)]</code> → <code>[0, 1, 4, 9, 16]</code>, and with a filter: <code>[n for n in nums if n % 2 == 0]</code>.</p>
<div class="deep"><b>Finest detail</b>A Python list is a <b>dynamic array</b>: a block of memory of slots pointing at objects. Reading <code>lst[i]</code> is instant (O(1)). <code>append</code> is usually instant too, because Python over-allocates spare room. But <code>insert(0, x)</code> must shift every element, so it gets slower as the list grows (O(n)).</div>`,
ex:[{lang:'py', code:`fruits = ["apple", "banana", "cherry"]
fruits.append("date")
fruits.insert(0, "avocado")
print(fruits, len(fruits))
print(fruits[1], fruits[-1], fruits[1:3])
last = fruits.pop()
print("removed", last)
print("banana" in fruits)

nums = [5, 3, 9, 1]
print(sorted(nums), nums)   # sorted() makes a new list
nums.sort()                 # .sort() changes nums itself
print(nums, sum(nums), min(nums), max(nums))`},{lang:'py', code:`a = [1, 2, 3]
b = a          # same list, two names
b.append(4)
print(a)       # [1, 2, 3, 4]: a changed too!

c = a.copy()   # a real copy
c.append(5)
print(a, c)`}],
quiz:[
 {q:'a = [1, 2]; b = a; b.append(3). What is a?', o:['[1, 2]','[1, 2, 3]','[3]','Error'], a:1, why:'a and b refer to the same list object.'},
 {q:'Difference between sorted(x) and x.sort()?', o:['None','sorted returns a new list; .sort() changes x and returns None','.sort() is for strings only','sorted is slower'], a:1, why:'A classic gotcha: x = x.sort() sets x to None.'},
 {q:'[n * 2 for n in range(3)] is…', o:['[0, 2, 4]','[2, 4, 6]','[0, 1, 2]','[1, 2, 3]'], a:0, why:'n is 0, 1, 2, doubled each time.'}
],
tasks:[{t:'Stats without shortcuts', d:'Read numbers on one line separated by spaces. Print the largest, the smallest and the average, separated by spaces. <code>4 17 9 42 8</code> → <code>42 4 16.0</code>. Bonus: find max and min with your own loop, like in your first lessons.', start:`numbers = [int(x) for x in input().split()]
`, tests:[{in:'4 17 9 42 8', out:'42 4 16.0'},{in:'1 2 3 4', out:'4 1 2.5'},{in:'-5 -1 -9', out:'-1 -9 -5.0'}], hint:'Average = sum(numbers) / len(numbers). Start largest and smallest at numbers[0].', sol:`numbers = [int(x) for x in input().split()]
largest = numbers[0]
smallest = numbers[0]
for n in numbers:
    if n > largest:
        largest = n
    if n < smallest:
        smallest = n
print(largest, smallest, sum(numbers) / len(numbers))`}]
},

{id:'p-func', m:'py', t:'Functions', min:25,
body:`<p>A <b>function</b> is a named, reusable block of code. You <b>define</b> it once with <code>def</code> and <b>call</b> it as many times as you like.</p>
{{0}}
<ul>
<li><b>Parameters</b> are the names in the definition (<code>width</code>, <code>height</code>). <b>Arguments</b> are the actual values you pass in.</li>
<li><code>return</code> sends a value <b>back</b> to whoever called the function and ends the function immediately. With no return, a function returns <code>None</code>.</li>
<li>Variables created inside a function are <b>local</b>: they disappear when it ends, and do not clash with names outside.</li>
</ul>
<h3>return vs print: the big beginner mix-up</h3>
<p><code>print</code> shows something to a <i>human</i>. <code>return</code> hands a value to the <i>program</i> so it can keep using it. A function that only prints cannot be used in further calculations.</p>
{{1}}
<h3>Why functions matter</h3>
<p>They let you name an idea, test it on its own, and reuse it. Large programs are thousands of small functions calling each other. A good function does <b>one thing</b>, has a clear name, and is short.</p>
<div class="deep"><b>Finest detail</b>Each call gets its own <b>stack frame</b> holding its local variables. Calls pile up on the <b>call stack</b> and are removed when they return. The traceback in an error message is a printout of that stack.</div>`,
ex:[{lang:'py', code:`def area(width, height):
    """Return the area of a rectangle."""
    return width * height

print(area(3, 4))
room = area(5, 2) + area(1, 1)
print(room)

def greet(name, greeting="Hello"):   # default value
    return f"{greeting}, {name}!"

print(greet("Ada"))
print(greet("Alan", "Welcome"))`},{lang:'py', code:`def double_print(x):
    print(x * 2)

def double_return(x):
    return x * 2

a = double_print(5)    # shows 10, but a is None
b = double_return(5)   # shows nothing, b is 10
print(a, b)`}],
quiz:[
 {q:'What does a function return if it has no return statement?', o:['0','""','None','An error'], a:2, why:'Python functions return None by default.'},
 {q:'In def f(x): …, x is a…', o:['argument','parameter','return value','global'], a:1, why:'Names in the definition are parameters; the values passed in are arguments.'},
 {q:'Code after a return statement in the same block…', o:['runs normally','never runs','runs twice','runs first'], a:1, why:'return ends the function immediately.'}
],
tasks:[{t:'Prime detector', d:'Write <code>is_prime(n)</code> that <b>returns</b> True if n is a prime number (only divisible by 1 and itself, and greater than 1), otherwise False.', start:`def is_prime(n):
    # your code here
    return False

print(is_prime(7))
`, check:`assert is_prime(2) is True, "2 is prime"
assert is_prime(3) is True, "3 is prime"
assert is_prime(97) is True, "97 is prime"
assert is_prime(1) is False, "1 is not prime"
assert is_prime(0) is False, "0 is not prime"
assert is_prime(91) is False, "91 = 7 x 13 is not prime"
assert is_prime(100) is False, "100 is not prime"`, hint:'If n < 2 return False. Then loop d from 2 up to n - 1; if n % d == 0 return False. After the loop, return True. Pro version: only check up to the square root of n.', sol:`def is_prime(n):
    if n < 2:
        return False
    d = 2
    while d * d <= n:
        if n % d == 0:
            return False
        d += 1
    return True

print(is_prime(7))`}]
},

{id:'p-dict', m:'py', t:'Dictionaries and sets', min:25,
body:`<p>A <b>dictionary</b> maps <b>keys</b> to <b>values</b>, like a real dictionary maps words to definitions.</p>
{{0}}
<ul>
<li>Look up with <code>d[key]</code>. A missing key raises <code>KeyError</code>; <code>d.get(key, default)</code> returns the default instead.</li>
<li>Add or change with <code>d[key] = value</code>. Remove with <code>del d[key]</code>.</li>
<li>Loop with <code>for key, value in d.items():</code>.</li>
<li>Keys must be immutable (strings, numbers, tuples), not lists.</li>
</ul>
<h3>The counting pattern</h3>
<p>One of the most useful patterns in all of programming:</p>
{{1}}
<h3>Sets</h3>
<p>A <b>set</b> is an unordered collection with <b>no duplicates</b>: <code>set([1, 1, 2])</code> → <code>{1, 2}</code>. Use sets to remove duplicates or to check membership quickly. They support maths operations: <code>|</code> union, <code>&amp;</code> intersection, <code>-</code> difference.</p>
<div class="deep"><b>Finest detail: why lookups are instant</b>Dicts and sets are <b>hash tables</b>. Python runs the key through a <b>hash function</b> that turns it into a number, and that number picks a slot in an array. So finding a key takes about the same time with 10 items or 10 million. Searching a list item by item gets slower as the list grows. Algorithms module, coming up.</div>`,
ex:[{lang:'py', code:`ages = {"Ada": 36, "Alan": 41}
ages["Grace"] = 85          # add
ages["Ada"] = 37            # update
print(ages["Alan"])
print(ages.get("Linus", "unknown"))
for name, age in ages.items():
    print(name, "->", age)
print("Ada" in ages, len(ages))`},{lang:'py', code:`text = "to be or not to be"
counts = {}
for word in text.split():
    counts[word] = counts.get(word, 0) + 1
print(counts)

print(set(text.split()))          # unique words`}],
quiz:[
 {q:'What does d.get("x", 0) return if "x" is not a key?', o:['None','KeyError','0','"x"'], a:2, why:'get returns the default when the key is missing.'},
 {q:'Which cannot be a dict key?', o:['"name"','42','(1, 2)','[1, 2]'], a:3, why:'Lists are mutable, so they are not hashable.'},
 {q:'len(set([3, 3, 3, 4])) is…', o:['1','2','3','4'], a:1, why:'A set keeps unique values: {3, 4}.'}
],
tasks:[{t:'Most common word', d:'Read a sentence of lowercase words. Print the most common word and how many times it appears, separated by a space. (The tests have no ties.)', start:`words = input().split()
`, tests:[{in:'the cat and the hat', out:'the 2'},{in:'a b b c c c', out:'c 3'},{in:'hello', out:'hello 1'}], hint:'Count with a dict, then loop over counts.items() keeping the best word and count so far: the same pattern as finding the biggest number.', sol:`words = input().split()
counts = {}
for w in words:
    counts[w] = counts.get(w, 0) + 1
best_word = None
best_count = 0
for w, c in counts.items():
    if c > best_count:
        best_word, best_count = w, c
print(best_word, best_count)`}]
},

{id:'p-errors', m:'py', t:'Errors, exceptions and debugging', min:25,
body:`<p>When something goes wrong while running, Python <b>raises an exception</b>. If nothing handles it, the program stops and prints a <b>traceback</b>.</p>
<table class="stack"><thead><tr><th>Exception</th><th>Usual cause</th></tr></thead><tbody>
<tr><td><code>SyntaxError</code></td><td>Code is not valid Python (missing colon, bracket, quote)</td></tr>
<tr><td><code>IndentationError</code></td><td>Inconsistent spaces</td></tr>
<tr><td><code>NameError</code></td><td>Misspelled or undefined name</td></tr>
<tr><td><code>TypeError</code></td><td>Wrong type, e.g. <code>"5" + 5</code></td></tr>
<tr><td><code>ValueError</code></td><td>Right type, bad value, e.g. <code>int("abc")</code></td></tr>
<tr><td><code>IndexError</code> / <code>KeyError</code></td><td>Position or key does not exist</td></tr>
<tr><td><code>ZeroDivisionError</code></td><td>Dividing by zero</td></tr>
</tbody></table>
<h3>Handling exceptions</h3>
{{0}}
<p>Only catch errors you <b>expect and can handle</b>, and name them (<code>except ValueError</code>). A bare <code>except:</code> hides real bugs.</p>
<h3>A professional debugging method</h3>
<ol><li><b>Reproduce</b> the bug reliably.</li><li><b>Read</b> the full error: type, message, line.</li><li><b>Hypothesise</b> one specific cause.</li><li><b>Inspect</b>: print the variables just before the failing line.</li><li><b>Change one thing</b>, re-run, check.</li><li>Stuck? Explain the code line by line out loud (<b>rubber duck debugging</b>). It works surprisingly often.</li></ol>
<div class="sec"><b>Security angle</b>OWASP 2025 added a whole category, <b>A10: Mishandling of Exceptional Conditions</b>. Crashing, showing stack traces with internal details to users, or "failing open" (granting access when a check errors out) are real vulnerabilities. Fail <b>safe</b>: when in doubt, deny.</div>`,
ex:[{lang:'py', code:`def safe_int(text):
    try:
        return int(text)
    except ValueError:
        print(f"'{text}' is not a whole number")
        return None

print(safe_int("42"))
print(safe_int("forty-two"))

try:
    result = 10 / 0
except ZeroDivisionError as e:
    print("Caught:", e)
finally:
    print("finally always runs")

def withdraw(balance, amount):
    if amount > balance:
        raise ValueError("insufficient funds")
    return balance - amount

print(withdraw(100, 30))`}],
quiz:[
 {q:'"5" + 5 raises…', o:['ValueError','TypeError','NameError','SyntaxError'], a:1, why:'You cannot add a str and an int: wrong types.'},
 {q:'Why is a bare except: bad?', o:['It is slower','It catches everything, hiding real bugs','It is a syntax error','It only works on Windows'], a:1, why:'It silently swallows errors you did not expect.'},
 {q:'"Fail open" means…', o:['Crashing loudly','Allowing access when a security check errors','Opening a file','Using try/finally'], a:1, why:'A failing check should deny (fail safe), never allow.'}
],
tasks:[{t:'Robust doubler', d:'Read two lines. For each: if it is a whole number print it doubled, otherwise print <code>Not a number</code>. Use try/except.', start:`for _ in range(2):
    text = input()
    # your code here
`, tests:[{in:'abc\n12', out:'Not a number\n24'},{in:'5\n-3', out:'10\n-6'},{in:'1.5\nx', out:'Not a number\nNot a number'}], hint:'try: n = int(text) … except ValueError: print("Not a number")', sol:`for _ in range(2):
    text = input()
    try:
        n = int(text)
        print(n * 2)
    except ValueError:
        print("Not a number")`}]
},

{id:'p-files', m:'py', t:'Files and modules', min:20,
body:`<h3>Files</h3>
<p>Programs save data that should outlive them in files. Always open files with <code>with</code>, which closes them automatically, even if an error happens.</p>
{{0}}
<ul><li>Modes: <code>"r"</code> read (default), <code>"w"</code> write (<b>erases</b> the file first!), <code>"a"</code> append to the end.</li>
<li><code>.read()</code> gives the whole text; looping over the file gives one line at a time, each ending with <code>"\\n"</code>. <code>.strip()</code> removes it.</li></ul>
<p>The Python here runs in your browser with a virtual in-memory file system, so files disappear when the page reloads. On your own computer they are real files on disk.</p>
<h3>Modules</h3>
<p>A <b>module</b> is a file of Python code you can <code>import</code>. Python ships with a huge <b>standard library</b>: <code>math</code>, <code>random</code>, <code>datetime</code>, <code>json</code>, <code>hashlib</code>, <code>sqlite3</code>, <code>socket</code> and hundreds more. Beyond that, <code>pip install</code> fetches third-party packages from PyPI.</p>
{{1}}
<div class="sec"><b>Security angle</b>Third-party packages are code written by strangers that you run with full trust. Attackers publish look-alike packages (<i>typosquatting</i>, such as "reqeusts") or hijack real ones. That is OWASP 2025's <b>A03: Software Supply Chain Failures</b>. Check names carefully and keep dependencies few and updated. Also note <code>random</code> is <b>not</b> for security: use <code>secrets</code> for passwords and tokens.</div>`,
ex:[{lang:'py', code:`with open("notes.txt", "w") as f:
    f.write("first line\\n")
    f.write("second line\\n")

with open("notes.txt", "a") as f:
    f.write("third line\\n")

with open("notes.txt") as f:
    for number, line in enumerate(f, start=1):
        print(number, line.strip())`},{lang:'py', code:`import math
import random
import secrets
from datetime import date

print(math.sqrt(144), math.pi)
print(random.randint(1, 6))          # fine for games
print(secrets.token_hex(16))         # safe for security tokens
print(date.today())`}],
quiz:[
 {q:'What does opening a file with "w" do to existing contents?', o:['Keeps them','Erases them','Appends to them','Encrypts them'], a:1, why:'"w" truncates the file. Use "a" to add.'},
 {q:'Why use with open(...)?', o:['It is faster','It closes the file automatically','It encrypts the file','It is required for reading'], a:1, why:'The file is closed when the block ends, even after errors.'},
 {q:'Which module should generate a password-reset token?', o:['random','math','secrets','time'], a:2, why:'secrets uses a cryptographically secure random generator.'}
],
tasks:[{t:'Line counter', d:'Write <code>count_lines(path)</code> that opens the file at <code>path</code> and returns how many lines it has. Ignore completely empty lines.', start:`def count_lines(path):
    # your code here
    return 0
`, check:`with open("t1.txt", "w") as f:
    f.write("a\\nb\\nc\\n")
with open("t2.txt", "w") as f:
    f.write("one\\n\\ntwo\\n\\n")
assert count_lines("t1.txt") == 3, f"t1.txt has 3 lines, got {count_lines('t1.txt')}"
assert count_lines("t2.txt") == 2, f"t2.txt has 2 non-empty lines, got {count_lines('t2.txt')}"`, hint:'with open(path) as f: loop over lines, count those where line.strip() is not empty.', sol:`def count_lines(path):
    count = 0
    with open(path) as f:
        for line in f:
            if line.strip():
                count += 1
    return count`}]
},

{id:'p-oop', m:'py', t:'Classes and objects', min:30,
body:`<p>As programs grow, you want to bundle <b>data</b> together with the <b>functions that work on it</b>. A <b>class</b> is a blueprint; an <b>object</b> (instance) is one thing built from it.</p>
{{0}}
<ul>
<li><code>__init__</code> runs when you create an object. It sets up its <b>attributes</b> (its data).</li>
<li><code>self</code> is the object itself. <code>self.balance</code> means "this account's balance".</li>
<li>Functions inside a class are <b>methods</b>. Calling <code>acct.deposit(50)</code> passes <code>acct</code> as <code>self</code> automatically.</li>
<li><code>__str__</code> controls what <code>print(obj)</code> shows.</li>
</ul>
<h3>Inheritance</h3>
<p>A class can extend another and reuse its code: <code>class SavingsAccount(BankAccount):</code> gets every method of BankAccount and can add or override some.</p>
<p>You have used objects all along: strings, lists and dicts are objects, and <code>.append()</code> is a method.</p>
<div class="sec"><b>Security angle</b>A class can <b>protect its own rules</b> (its <i>invariants</i>). If the only way to change a balance is through methods that refuse negative amounts and overdrafts, no other part of the program can corrupt it. Validating inside the object is better than trusting every caller.</div>`,
ex:[{lang:'py', code:`class Dog:
    def __init__(self, name, age):
        self.name = name
        self.age = age

    def bark(self):
        return f"{self.name} says woof!"

    def __str__(self):
        return f"Dog({self.name}, {self.age})"

rex = Dog("Rex", 3)
fido = Dog("Fido", 7)
print(rex.bark())
print(fido)
print(rex.age + fido.age)`}],
quiz:[
 {q:'What is self?', o:['A Python keyword for the class','The object the method was called on','The parent class','A global variable'], a:1, why:'self refers to the specific instance.'},
 {q:'When does __init__ run?', o:['When the class is defined','When an object is created','When the program ends','When print is called'], a:1, why:'Dog("Rex", 3) calls __init__.'}
],
tasks:[{t:'Secure bank account', d:'Write a class <code>BankAccount</code> with: <code>balance</code> starting at 0; <code>deposit(amount)</code>; and <code>withdraw(amount)</code>. Both methods must <code>raise ValueError</code> if amount is not positive, and <code>withdraw</code> must raise <code>ValueError</code> if there is not enough money.', start:`class BankAccount:
    def __init__(self):
        self.balance = 0

    def deposit(self, amount):
        pass

    def withdraw(self, amount):
        pass
`, check:`a = BankAccount()
a.deposit(100)
a.withdraw(30)
assert a.balance == 70, f"balance should be 70, got {a.balance}"
for bad in [lambda: a.withdraw(500), lambda: a.deposit(-5), lambda: a.withdraw(0)]:
    try:
        bad()
        raise AssertionError("an invalid operation did not raise ValueError")
    except ValueError:
        pass
assert a.balance == 70, "a refused operation must not change the balance"`, hint:'if amount <= 0: raise ValueError("amount must be positive"). In withdraw, also check amount > self.balance.', sol:`class BankAccount:
    def __init__(self):
        self.balance = 0

    def deposit(self, amount):
        if amount <= 0:
            raise ValueError("amount must be positive")
        self.balance += amount

    def withdraw(self, amount):
        if amount <= 0:
            raise ValueError("amount must be positive")
        if amount > self.balance:
            raise ValueError("insufficient funds")
        self.balance -= amount`}]
},

/* ===================== MODULE: ALGORITHMS ===================== */
{id:'a-bigo', m:'algo', t:'Big-O: measuring how code scales', min:25,
body:`<p>An <b>algorithm</b> is a precise, step-by-step method for solving a problem. Finding the biggest number in a list, your very first program, was an algorithm. Two algorithms can solve the same problem at wildly different speeds.</p>
<p>We don't measure in seconds (that depends on the machine). We ask: <b>as the input size n grows, how does the number of steps grow?</b> That is <b>Big-O notation</b>.</p>
<table class="stack"><thead><tr><th>Big-O</th><th>Name</th><th>Example</th><th>Steps for n = 1,000,000</th></tr></thead><tbody>
<tr><td>O(1)</td><td>constant</td><td>list index, dict lookup</td><td>1</td></tr>
<tr><td>O(log n)</td><td>logarithmic</td><td>binary search</td><td>~20</td></tr>
<tr><td>O(n)</td><td>linear</td><td>find the max</td><td>1,000,000</td></tr>
<tr><td>O(n log n)</td><td>linearithmic</td><td>good sorting</td><td>~20,000,000</td></tr>
<tr><td>O(n²)</td><td>quadratic</td><td>compare every pair</td><td>1,000,000,000,000</td></tr>
<tr><td>O(2ⁿ)</td><td>exponential</td><td>try every subset</td><td>more than atoms in the universe</td></tr>
</tbody></table>
<p>Rules: keep only the <b>fastest-growing</b> term, and drop constants. 3n² + 5n + 2 is O(n²). A loop inside a loop over the same data is usually O(n²).</p>
{{0}}
<div class="deep"><b>Finest detail</b>Big-O describes an <b>upper bound</b>, usually for the <b>worst case</b>. Related notations: Ω (lower bound) and Θ (tight bound). Space complexity uses the same notation for memory. And constants do matter in practice: an O(n) algorithm with a huge constant can lose to an O(n log n) one on real data.</div>
<div class="sec"><b>Security angle</b>Algorithmic complexity attacks: if a server uses an O(n²) algorithm on user input, an attacker can send input crafted to trigger the worst case and take the server down. Regular expressions with catastrophic backtracking (ReDoS) are a famous example.</div>`,
ex:[{lang:'py', code:`import time

def has_duplicate_slow(items):        # O(n^2): compare every pair
    for i in range(len(items)):
        for j in range(i + 1, len(items)):
            if items[i] == items[j]:
                return True
    return False

def has_duplicate_fast(items):        # O(n): one pass with a set
    seen = set()
    for x in items:
        if x in seen:
            return True
        seen.add(x)
    return False

data = list(range(3000))
for f in (has_duplicate_slow, has_duplicate_fast):
    start = time.perf_counter()
    f(data)
    print(f.__name__, round(time.perf_counter() - start, 4), "seconds")`}],
quiz:[
 {q:'A loop over n items with another loop over n items inside it is…', o:['O(n)','O(2n)','O(n²)','O(log n)'], a:2, why:'n × n steps.'},
 {q:'Simplify O(5n + 300)', o:['O(5n)','O(n)','O(300)','O(1)'], a:1, why:'Drop constants and lower-order terms.'},
 {q:'Looking up a key in a Python dict is on average…', o:['O(1)','O(n)','O(n²)','O(log n)'], a:0, why:'Hash tables give constant-time average lookup.'}
]},

{id:'a-search', m:'algo', t:'Searching: linear and binary search', min:25,
body:`<p><b>Linear search</b> checks items one by one: O(n). It works on any list.</p>
<p><b>Binary search</b> works only on a <b>sorted</b> list, and it is dramatically faster. Look at the middle item. If it is your target, done. If the target is smaller, throw away the right half; if bigger, throw away the left half. Repeat.</p>
<p>Each step halves the remaining items, so 1,000,000 items need at most about <b>20</b> steps (2²⁰ ≈ 1,048,576). That is O(log n). It's the "guess my number, higher or lower?" game, played perfectly.</p>
{{0}}
<div class="deep"><b>Finest detail</b>Binary search is famously easy to get subtly wrong: off-by-one bounds, infinite loops when <code>low</code> and <code>high</code> stop moving, and in languages with fixed-size integers, <code>(low + high) / 2</code> can overflow. Java's standard library shipped that overflow bug for about nine years. The safe form is <code>low + (high - low) // 2</code>.</div>`,
ex:[{lang:'py', code:`def linear_search(items, target):
    for i, x in enumerate(items):
        if x == target:
            return i
    return -1

def guess_game(secret, low=1, high=1_000_000):
    steps = 0
    while low <= high:
        steps += 1
        mid = (low + high) // 2
        if mid == secret:
            return steps
        elif mid < secret:
            low = mid + 1
        else:
            high = mid - 1

print(linear_search([7, 3, 9], 9))
print("Found 777777 in", guess_game(777777), "guesses")`}],
quiz:[
 {q:'What must be true for binary search to work?', o:['The list is short','The list is sorted','The items are numbers','The list has no duplicates'], a:1, why:'Halving only works if order tells you which side to keep.'},
 {q:'About how many steps does binary search need for 1,000,000 items?', o:['20','1,000','500,000','1,000,000'], a:0, why:'log₂(1,000,000) ≈ 20.'}
],
tasks:[{t:'Implement binary search', d:'Write <code>binary_search(items, target)</code> for a sorted list. Return the index of target, or <code>-1</code> if it is not present. Do not use <code>.index()</code> or <code>in</code>.', start:`def binary_search(items, target):
    low = 0
    high = len(items) - 1
    # your loop here
    return -1
`, check:`data = [1, 3, 5, 7, 9, 11, 13]
for i, v in enumerate(data):
    assert binary_search(data, v) == i, f"should find {v} at index {i}"
assert binary_search(data, 4) == -1, "4 is not in the list"
assert binary_search(data, 100) == -1, "100 is not in the list"
assert binary_search([], 3) == -1, "empty list must return -1"
big = list(range(0, 2_000_000, 2))
assert binary_search(big, 1_234_568) == 617284, "large list failed"`, hint:'while low <= high: mid = (low + high) // 2; compare items[mid] with target and move low or high past mid.', sol:`def binary_search(items, target):
    low = 0
    high = len(items) - 1
    while low <= high:
        mid = (low + high) // 2
        if items[mid] == target:
            return mid
        elif items[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return -1`}]
},

{id:'a-sort', m:'algo', t:'Sorting algorithms', min:30,
body:`<p>Sorting is one of the most studied problems in computer science, because sorted data makes everything else (searching, de-duplicating, merging) easier.</p>
<h3>Bubble sort: simple, O(n²)</h3>
<p>Walk through the list, swapping neighbours that are in the wrong order. After one pass the largest item has "bubbled" to the end. Repeat. Easy to understand, far too slow for big data.</p>
<h3>Selection sort: O(n²)</h3>
<p>Find the smallest item, put it first. Find the next smallest, put it second. And so on.</p>
<h3>Merge sort: O(n log n)</h3>
<p><b>Divide and conquer</b>: split the list in half, sort each half (by the same method), then <b>merge</b> the two sorted halves by repeatedly taking the smaller front item. There are log n levels of splitting with n work per level.</p>
{{0}}
<p>Real languages use tuned hybrids. Python's <code>sorted()</code> uses <b>Timsort</b> (with an improved "Powersort" merge strategy since Python 3.11), mixing merge sort with insertion sort and exploiting runs of already-sorted data. Use the built-in in real code; write your own to learn.</p>
<div class="deep"><b>Finest detail</b>No sort that only compares items can beat O(n log n) in the worst case. That is a mathematical proof, not a lack of cleverness. A sort is <b>stable</b> if equal items keep their original order, which matters when sorting by several keys in turn. Python's sort is stable.</div>`,
ex:[{lang:'py', code:`def merge_sort(items):
    if len(items) <= 1:
        return items
    mid = len(items) // 2
    left = merge_sort(items[:mid])
    right = merge_sort(items[mid:])
    merged = []
    i = j = 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            merged.append(left[i]); i += 1
        else:
            merged.append(right[j]); j += 1
    return merged + left[i:] + right[j:]

print(merge_sort([38, 27, 43, 3, 9, 82, 10]))
print(sorted(["pear", "fig", "apple"], key=len))   # sort by length`}],
quiz:[
 {q:'Merge sort\'s time complexity is…', o:['O(n)','O(n log n)','O(n²)','O(log n)'], a:1, why:'log n levels × n work per level.'},
 {q:'A stable sort…', o:['never crashes','keeps equal items in their original order','uses no memory','only sorts numbers'], a:1, why:'Stability preserves the order of ties.'}
],
tasks:[{t:'Bubble sort', d:'Write <code>bubble_sort(items)</code> that returns a <b>new</b> sorted list (smallest first) using bubble sort. Do not use <code>sorted()</code> or <code>.sort()</code>.', start:`def bubble_sort(items):
    result = items.copy()
    # your code here
    return result
`, check:`import random
for _ in range(30):
    data = [random.randint(-50, 50) for _ in range(random.randint(0, 15))]
    original = data.copy()
    assert bubble_sort(data) == sorted(original), f"wrong result for {original}"
    assert data == original, "do not modify the input list"`, hint:'Outer loop n times; inner loop j from 0 to n - 2; if result[j] > result[j + 1], swap them.', sol:`def bubble_sort(items):
    result = items.copy()
    n = len(result)
    for i in range(n):
        for j in range(n - 1 - i):
            if result[j] > result[j + 1]:
                result[j], result[j + 1] = result[j + 1], result[j]
    return result`}]
},

{id:'a-rec', m:'algo', t:'Recursion', min:25,
body:`<p>A <b>recursive</b> function solves a problem by calling <b>itself</b> on a smaller version of the same problem. Every recursive function needs two parts:</p>
<ol><li>A <b>base case</b>: a version so small the answer is obvious. It stops the recursion.</li>
<li>A <b>recursive case</b>: shrink the problem and call yourself.</li></ol>
{{0}}
<p>Each call waits on the <b>call stack</b> for the call below it to finish. Forget the base case and the calls never stop. Python stops you at about 1,000 levels with <code>RecursionError</code>, its version of a <b>stack overflow</b>.</p>
<h3>When recursion shines</h3>
<p>Anything shaped like a tree: folders inside folders, HTML elements inside elements, merge sort, exploring every path in a maze or a game.</p>
<div class="deep"><b>Finest detail: memoization</b>The naive Fibonacci below recomputes the same values again and again: about 2ⁿ calls. Caching results that are already computed (<b>memoization</b>, here with <code>functools.lru_cache</code>) turns it into O(n). That idea is the heart of <b>dynamic programming</b>.</div>`,
ex:[{lang:'py', code:`def factorial(n):
    if n <= 1:              # base case
        return 1
    return n * factorial(n - 1)   # recursive case

print(factorial(5))         # 5*4*3*2*1 = 120

def countdown(n):
    if n == 0:
        print("Go!")
        return
    print(n)
    countdown(n - 1)

countdown(3)

from functools import lru_cache

@lru_cache(maxsize=None)
def fib(n):
    return n if n < 2 else fib(n - 1) + fib(n - 2)

print(fib(90))              # instant thanks to memoization`}],
quiz:[
 {q:'What does every recursive function need to stop?', o:['A loop','A base case','A global variable','A return of None'], a:1, why:'The base case ends the chain of calls.'},
 {q:'What happens without a base case in Python?', o:['Infinite output','RecursionError (stack overflow)','It returns 0','Nothing'], a:1, why:'The call stack hits its limit.'}
],
tasks:[{t:'Recursive digit sum', d:'Write <code>sum_digits(n)</code> that returns the sum of the digits of a non-negative integer using <b>recursion</b> (no loops, no strings). <code>sum_digits(1234)</code> → 10.', start:`def sum_digits(n):
    # base case?
    # recursive case?
    return 0
`, check:`assert sum_digits(0) == 0, "sum_digits(0) should be 0"
assert sum_digits(7) == 7, "sum_digits(7) should be 7"
assert sum_digits(1234) == 10, "sum_digits(1234) should be 10"
assert sum_digits(99999) == 45, "sum_digits(99999) should be 45"`, hint:'n % 10 is the last digit and n // 10 removes it. Base case: n < 10.', sol:`def sum_digits(n):
    if n < 10:
        return n
    return n % 10 + sum_digits(n // 10)`}]
},

{id:'a-stack', m:'algo', t:'Stacks, queues and linked lists', min:25,
body:`<p>Data structures are ways to organise data so certain operations are fast.</p>
<h3>Stack: last in, first out (LIFO)</h3>
<p>Like a stack of plates: you push onto the top and pop from the top. Used for undo, the browser back button, the call stack and checking brackets. A Python list is a perfect stack: <code>append</code> to push, <code>pop()</code> to pop. Both are O(1).</p>
<h3>Queue: first in, first out (FIFO)</h3>
<p>Like a line at a shop. Used for print jobs, network packet buffers, task scheduling and breadth-first search. Do not use <code>list.pop(0)</code> (it is O(n)); use <code>collections.deque</code>, which is O(1) at both ends.</p>
{{0}}
<h3>Linked list</h3>
<p>Each <b>node</b> holds a value plus a pointer to the next node. Inserting at the front is O(1) without shifting anything, but reaching item <i>i</i> means walking i steps: O(n). It's a trade-off against arrays, which have instant indexing but slow middle inserts.</p>
<div class="sec"><b>Security angle</b>The classic <b>stack buffer overflow</b>: in C, a program copies user input into a fixed-size array on the call stack without checking its length. The extra bytes overwrite the saved <i>return address</i>, so when the function returns, the CPU jumps wherever the attacker wants. Defences include stack canaries, non-executable stacks and ASLR, plus memory-safe languages like Python and Rust.</div>`,
ex:[{lang:'py', code:`stack = []
stack.append("page1"); stack.append("page2"); stack.append("page3")
print("back to:", stack.pop())     # page3: last in, first out

from collections import deque
queue = deque()
queue.append("job1"); queue.append("job2"); queue.append("job3")
print("printing:", queue.popleft())   # job1: first in, first out

class Node:
    def __init__(self, value, next=None):
        self.value = value
        self.next = next

head = Node(1, Node(2, Node(3)))
node = head
while node:
    print(node.value, end=" -> ")
    node = node.next
print("None")`}],
quiz:[
 {q:'Which structure is LIFO?', o:['Queue','Stack','Set','Dictionary'], a:1, why:'Last in, first out: a stack.'},
 {q:'Why use deque for a queue instead of list.pop(0)?', o:['It sorts automatically','popleft() is O(1); pop(0) is O(n)','Lists cannot hold strings','deque is encrypted'], a:1, why:'Removing from the front of a list shifts every element.'}
],
tasks:[{t:'Bracket matcher', d:'Write <code>is_balanced(s)</code> that returns True if every <code>( [ {</code> in s is closed by the matching bracket in the right order. Other characters are ignored. Use a stack.', start:`def is_balanced(s):
    pairs = {")": "(", "]": "[", "}": "{"}
    stack = []
    # your code here
    return True
`, check:`assert is_balanced("") is True
assert is_balanced("(a[b]{c})") is True
assert is_balanced("print(x[0])") is True
assert is_balanced("(]") is False, "(] is not balanced"
assert is_balanced("((") is False, "(( is never closed"
assert is_balanced(")(") is False, ")( closes before opening"
assert is_balanced("{[(])}") is False, "wrong nesting order"`, hint:'Opening bracket: push it. Closing bracket: if the stack is empty or the popped value is not pairs[ch], return False. At the end, the stack must be empty.', sol:`def is_balanced(s):
    pairs = {")": "(", "]": "[", "}": "{"}
    stack = []
    for ch in s:
        if ch in "([{":
            stack.append(ch)
        elif ch in pairs:
            if not stack or stack.pop() != pairs[ch]:
                return False
    return len(stack) == 0`}]
},

{id:'a-graph', m:'algo', t:'Graphs and breadth-first search', min:30,
body:`<p>A <b>graph</b> is a set of <b>nodes</b> (vertices) connected by <b>edges</b>. Graphs model a huge amount of the world: road maps, social networks, the internet's routers, web links, dependencies between software packages, and how an attacker can move through a network.</p>
<p>In code, a graph is usually an <b>adjacency list</b>: a dict mapping each node to its neighbours.</p>
<h3>Breadth-first search (BFS)</h3>
<p>BFS explores in rings: first all neighbours of the start, then all of <i>their</i> neighbours, and so on, using a <b>queue</b>. Because it explores in order of distance, the first time BFS reaches a node it has found the <b>shortest path</b> (fewest edges) to it.</p>
<p><b>Depth-first search</b> (DFS) instead goes as deep as possible before backtracking, using a stack or recursion. It's good for mazes, cycle detection and exploring everything.</p>
{{0}}
<div class="deep"><b>Finest detail</b>BFS and DFS are both O(V + E): every vertex and edge is visited once. For roads with distances (weighted edges), use <b>Dijkstra's algorithm</b>, which is BFS with a priority queue. GPS routing and internet routing protocols like OSPF are built on it.</div>
<div class="sec"><b>Security angle</b>Defenders use tools like BloodHound that model a company's network as a graph (users, computers, permissions) and run shortest-path searches to find the quickest route an attacker could take to domain admin, so they can cut it first.</div>`,
ex:[{lang:'py', code:`from collections import deque

network = {
    "laptop": ["router"],
    "router": ["laptop", "server", "printer"],
    "server": ["router", "database"],
    "printer": ["router"],
    "database": ["server"],
}

def bfs_order(graph, start):
    visited = {start}
    queue = deque([start])
    order = []
    while queue:
        node = queue.popleft()
        order.append(node)
        for nxt in graph[node]:
            if nxt not in visited:
                visited.add(nxt)
                queue.append(nxt)
    return order

print(bfs_order(network, "laptop"))`}],
quiz:[
 {q:'Which data structure does BFS use?', o:['Stack','Queue','Set only','Binary tree'], a:1, why:'A FIFO queue explores nodes in order of distance.'},
 {q:'BFS finds the shortest path when…', o:['edges have different weights','all edges count the same (unweighted)','the graph is a tree only','never'], a:1, why:'For weighted edges you need Dijkstra.'}
],
tasks:[{t:'Fewest hops', d:'Write <code>shortest_hops(graph, start, goal)</code> returning the minimum number of edges from start to goal, or <code>-1</code> if it cannot be reached.', start:`from collections import deque

def shortest_hops(graph, start, goal):
    # store (node, distance) pairs in the queue
    return -1
`, check:`g = {"a": ["b", "c"], "b": ["a", "d"], "c": ["a", "d"], "d": ["b", "c", "e"], "e": ["d"], "x": []}
assert shortest_hops(g, "a", "a") == 0, "start == goal is 0 hops"
assert shortest_hops(g, "a", "b") == 1
assert shortest_hops(g, "a", "d") == 2
assert shortest_hops(g, "a", "e") == 3
assert shortest_hops(g, "a", "x") == -1, "x is unreachable"`, hint:'queue = deque([(start, 0)]); visited = {start}. Pop (node, d); if node == goal return d; push unvisited neighbours with d + 1.', sol:`from collections import deque

def shortest_hops(graph, start, goal):
    queue = deque([(start, 0)])
    visited = {start}
    while queue:
        node, d = queue.popleft()
        if node == goal:
            return d
        for nxt in graph.get(node, []):
            if nxt not in visited:
                visited.add(nxt)
                queue.append((nxt, d + 1))
    return -1`}]
},

/* ===================== MODULE: NETWORKS ===================== */
{id:'n-basics', m:'net', t:'IP addresses, ports and packets', min:25,
body:`<p>A <b>network</b> is computers exchanging data. Data is not sent in one piece; it is chopped into <b>packets</b>, each with a <b>header</b> (addresses and control info) and a <b>payload</b> (the data).</p>
<h3>IP addresses</h3>
<p>Every device on the internet is reached through an <b>IP address</b>. <b>IPv4</b> addresses are <b>32 bits</b>, written as four bytes in decimal: <code>192.168.1.10</code>. Each part is one byte, so 0–255 (your binary lessons are paying off). That allows about 4.3 billion addresses, which is not enough, so <b>IPv6</b> uses 128 bits: <code>2001:db8::8a2e:370:7334</code>.</p>
<ul><li><b>Private ranges</b> (only inside local networks): <code>10.0.0.0/8</code>, <code>172.16.0.0/12</code>, <code>192.168.0.0/16</code>.</li>
<li><code>127.0.0.1</code> is <b>localhost</b>: this computer itself.</li>
<li>Your router uses <b>NAT</b> to share one public IP among all your home devices.</li>
<li><code>/24</code> (CIDR notation) means the first 24 bits are the network part, so <code>192.168.1.0/24</code> covers .0 to .255.</li></ul>
<h3>Ports</h3>
<p>An IP gets data to the right <i>machine</i>; a <b>port</b> (a 16-bit number, 0–65535) gets it to the right <i>program</i> on that machine. Well-known ports: 22 SSH, 53 DNS, 80 HTTP, 443 HTTPS, 3306 MySQL.</p>
<h3>Layers</h3>
<table class="stack"><thead><tr><th>Layer (TCP/IP model)</th><th>Job</th><th>Examples</th></tr></thead><tbody>
<tr><td>Application</td><td>What programs say</td><td>HTTP, DNS, SSH</td></tr>
<tr><td>Transport</td><td>Program-to-program delivery, ports</td><td>TCP, UDP</td></tr>
<tr><td>Internet</td><td>Machine-to-machine routing</td><td>IP</td></tr>
<tr><td>Link</td><td>The local wire or radio</td><td>Ethernet, Wi-Fi (MAC addresses)</td></tr>
</tbody></table>
<p>Each layer wraps the one above in its own header, like envelopes inside envelopes. That is called <b>encapsulation</b>. The 7-layer <b>OSI model</b> is the textbook version of the same idea.</p>
{{0}}
<div class="sec"><b>Security angle</b>An open port is a door. <b>Port scanning</b> (with tools like nmap) lists which doors are open, the first step of both attackers and defenders. Only ever scan networks you own or have written permission to test; scanning others can be illegal.</div>`,
ex:[{lang:'py', code:`import ipaddress

ip = ipaddress.ip_address("192.168.1.10")
print(ip.is_private, int(ip))

net = ipaddress.ip_network("192.168.1.0/24")
print(net.num_addresses, "addresses")
print(ip in net)

for part in "192.168.1.10".split("."):
    print(part, "=", format(int(part), "08b"))`}],
quiz:[
 {q:'How many bits are in an IPv4 address?', o:['8','16','32','128'], a:2, why:'Four bytes = 32 bits.'},
 {q:'What does a port identify?', o:['The country','A specific program or service on a machine','The Wi-Fi password','The router brand'], a:1, why:'IP finds the machine; the port finds the service.'},
 {q:'Which IP is private?', o:['8.8.8.8','192.168.0.5','1.1.1.1','142.250.1.1'], a:1, why:'192.168.0.0/16 is a private range.'}
],
tasks:[{t:'IP to binary', d:'Read an IPv4 address and print it in binary: four 8-bit groups joined by dots. <code>192.168.1.1</code> → <code>11000000.10101000.00000001.00000001</code>.', start:`ip = input()
`, tests:[{in:'192.168.1.1', out:'11000000.10101000.00000001.00000001'},{in:'10.0.0.255', out:'00001010.00000000.00000000.11111111'},{in:'127.0.0.1', out:'01111111.00000000.00000000.00000001'}], hint:'Split on ".", convert each part with format(int(p), "08b"), then ".".join(...).', sol:`ip = input()
print(".".join(format(int(p), "08b") for p in ip.split(".")))`}]
},

{id:'n-tcp', m:'net', t:'TCP and UDP', min:20,
body:`<p>The transport layer has two main protocols, with different promises.</p>
<h3>TCP: reliable, ordered</h3>
<p>Before sending data, TCP sets up a connection with the <b>three-way handshake</b>:</p>
<ol><li>Client → server: <b>SYN</b> ("let's talk, my sequence number starts at X")</li>
<li>Server → client: <b>SYN-ACK</b> ("OK, mine starts at Y, and I got yours")</li>
<li>Client → server: <b>ACK</b> ("got yours too")</li></ol>
<p>Then every byte is numbered (<b>sequence numbers</b>) and acknowledged. Lost packets are <b>retransmitted</b>, out-of-order packets are <b>reordered</b>, and <b>flow control</b> and <b>congestion control</b> slow the sender down if the receiver or network is overwhelmed. The connection ends with FIN packets. Used by the web, email, SSH and file transfer.</p>
<h3>UDP: fast, no promises</h3>
<p>UDP just sends datagrams: no handshake, no guarantees about delivery or order. That makes it lower latency, which is what you want when late data is useless anyway: video calls, online games, voice, DNS lookups.</p>
<p>Modern twist: <b>QUIC</b>, the transport under <b>HTTP/3</b>, builds its own reliability and encryption on top of UDP to avoid TCP's delays.</p>
<div class="sec"><b>Security angle</b>A <b>SYN flood</b> sends huge numbers of SYNs and never completes the handshake, filling the server's table of half-open connections (a denial-of-service attack). Defence: SYN cookies. Because UDP has no handshake, its source address is easy to fake, which enables <b>amplification attacks</b>, where small spoofed requests trigger huge replies aimed at a victim.</div>
<div class="deep"><b>Finest detail</b>TCP's initial sequence numbers are randomised. In the 1990s they were predictable, allowing attackers to inject packets into other people's connections (the famous Mitnick attack).</div>`,
quiz:[
 {q:'What is the order of the TCP handshake?', o:['ACK, SYN, FIN','SYN, SYN-ACK, ACK','HELLO, OK, GO','SYN, FIN, ACK'], a:1, why:'SYN → SYN-ACK → ACK.'},
 {q:'Why do online games often use UDP?', o:['It is encrypted','Low latency matters more than resending old data','It is more reliable','Browsers require it'], a:1, why:'A late position update is useless; speed wins.'},
 {q:'A SYN flood attacks…', o:['DNS records','the server\'s half-open connection capacity','the user\'s password','the Wi-Fi signal'], a:1, why:'It exhausts resources reserved for pending handshakes.'}
]},

{id:'n-http', m:'net', t:'DNS, HTTP and HTTPS', min:30,
body:`<h3>DNS: the internet's phone book</h3>
<p>Humans use names (<code>example.com</code>); packets need IP addresses. <b>DNS</b> translates. Your computer asks a <b>resolver</b> (often your ISP's, or 1.1.1.1 / 8.8.8.8). If the answer is not cached, the resolver asks a <b>root server</b> ("who handles .com?"), then the <b>.com TLD server</b> ("who handles example.com?"), then the domain's <b>authoritative server</b>, which gives the final answer. Answers are cached for their <b>TTL</b>.</p>
<p>Record types: <b>A</b> (IPv4), <b>AAAA</b> (IPv6), <b>CNAME</b> (alias), <b>MX</b> (mail server), <b>TXT</b> (text, used for verification and email security), <b>NS</b> (name servers).</p>
<h3>HTTP: how the web talks</h3>
<p>HTTP is a text protocol: the client sends a <b>request</b> and the server sends back a <b>response</b>.</p>
<pre class="plain">GET /index.html HTTP/1.1
Host: example.com
User-Agent: Mozilla/5.0
Cookie: session=abc123

HTTP/1.1 200 OK
Content-Type: text/html
Content-Length: 1256

&lt;!DOCTYPE html&gt;...</pre>
<ul><li><b>Methods:</b> GET (read), POST (create / submit), PUT / PATCH (update), DELETE.</li>
<li><b>Status codes:</b> 2xx success (200 OK, 201 Created), 3xx redirect (301, 302), 4xx client error (400, 401 Unauthorized, 403 Forbidden, 404 Not Found, 429 Too Many Requests), 5xx server error (500, 503).</li>
<li><b>Stateless:</b> every request stands alone. <b>Cookies</b> are how servers remember you between requests.</li></ul>
<h3>HTTPS = HTTP inside TLS</h3>
<p><b>TLS</b> encrypts the connection and proves the server's identity with a <b>certificate</b>, signed by a <b>certificate authority</b> your device trusts. Without it, anyone on the network path (public Wi-Fi, your ISP) can read and change everything.</p>
{{0}}
<div class="sec"><b>Security angle</b><b>DNS spoofing</b> poisons answers to send you to a fake site, and DNSSEC signs records to stop it. HTTP headers are attacker-controlled input too: the Host header, cookies and User-Agent can all be forged, so servers must never trust them blindly.</div>`,
ex:[{lang:'py', code:`raw = """GET /search?q=python HTTP/1.1
Host: example.com
User-Agent: CodeAtlas/1.0
Accept: text/html"""

lines = raw.split("\\n")
method, path, version = lines[0].split(" ")
headers = {}
for line in lines[1:]:
    name, value = line.split(": ", 1)
    headers[name] = value

print("Method:", method)
print("Path:", path)
print("Host:", headers["Host"])`}],
quiz:[
 {q:'Which DNS record maps a name to an IPv4 address?', o:['MX','A','TXT','CNAME'], a:1, why:'A = address (IPv4). AAAA is IPv6.'},
 {q:'Status 403 means…', o:['Not found','Server crashed','Forbidden: authenticated or not, you may not access this','OK'], a:2, why:'403 Forbidden; 401 means not authenticated.'},
 {q:'What does TLS add to HTTP?', o:['Speed only','Encryption and server identity verification','Images','Cookies'], a:1, why:'Confidentiality, integrity and authentication.'}
],
tasks:[{t:'Status line parser', d:'Read an HTTP status line like <code>HTTP/1.1 404 Not Found</code>. Print the code and its category: <code>success</code> (2xx), <code>redirect</code> (3xx), <code>client error</code> (4xx), <code>server error</code> (5xx), else <code>other</code>.', start:`line = input()
`, tests:[{in:'HTTP/1.1 404 Not Found', out:'404 client error'},{in:'HTTP/1.1 200 OK', out:'200 success'},{in:'HTTP/2 503 Service Unavailable', out:'503 server error'},{in:'HTTP/1.1 301 Moved Permanently', out:'301 redirect'}], hint:'code = int(line.split()[1]); first digit = code // 100.', sol:`line = input()
code = int(line.split()[1])
kind = {2: "success", 3: "redirect", 4: "client error", 5: "server error"}.get(code // 100, "other")
print(code, kind)`}]
},

{id:'n-enter', m:'net', t:'What happens when you press Enter', min:20,
body:`<p>This is a famous interview question because the answer touches nearly everything. You type <code>https://example.com</code> and press Enter:</p>
<ol>
<li><b>Keyboard → OS → browser.</b> The key press becomes a hardware interrupt; the OS delivers it to the browser, which parses what you typed as a URL.</li>
<li><b>Cache checks.</b> HSTS list (must this site use HTTPS?), the browser's DNS cache, then the OS's.</li>
<li><b>DNS lookup.</b> If still unknown: resolver → root → .com → authoritative server → IP address (usually over UDP port 53, or encrypted DNS).</li>
<li><b>Routing.</b> Your machine sees the IP is not local, so it sends packets to its default gateway (your router), using ARP to find the router's MAC address. NAT rewrites your private IP to your public one, and routers hop the packets across the internet using BGP routing tables.</li>
<li><b>TCP handshake</b> with port 443: SYN, SYN-ACK, ACK.</li>
<li><b>TLS handshake.</b> They agree on a cipher, the server presents its certificate, your browser verifies the chain up to a trusted CA, and a key exchange (ECDHE) creates shared session keys.</li>
<li><b>HTTP request</b>: <code>GET /</code> with Host, cookies and headers, all encrypted.</li>
<li><b>Server side.</b> A load balancer passes it to a web server, application code runs, perhaps queries a database, and builds the HTML response.</li>
<li><b>Response</b>: <code>200 OK</code> plus HTML, sent back as packets and reassembled by TCP.</li>
<li><b>Rendering.</b> The browser parses HTML into the DOM and CSS into the CSSOM, fetches images, scripts and fonts (repeating steps 3–9 for other servers), runs JavaScript, computes layout, paints pixels, and the GPU composites them onto your screen.</li>
</ol>
<p>All in a few hundred milliseconds. When you can explain each step in depth, you understand how the internet works, and you know every place it can be attacked.</p>
<div class="sec"><b>Security angle: an attack at every step</b>Keyloggers (1), DNS spoofing (3), ARP spoofing and BGP hijacking (4), SYN floods (5), fake certificates (6), session hijacking (7), SQL injection on the server (8), XSS in the page (10). Defence in depth means protecting every layer.</div>`,
quiz:[
 {q:'What comes first?', o:['TLS handshake','TCP handshake','DNS lookup','HTTP request'], a:2, why:'You need the IP before you can connect.'},
 {q:'What does the browser verify during the TLS handshake?', o:['Your password','The server\'s certificate chain up to a trusted CA','The HTML is valid','Your IP address'], a:1, why:'That is how you know you are talking to the real site.'},
 {q:'ARP is used to…', o:['find the MAC address for a local IP','encrypt traffic','translate domain names','compress images'], a:0, why:'ARP maps IP addresses to MAC addresses on the local network.'}
]},

/* ===================== MODULE: LINUX ===================== */
{id:'l-shell', m:'linux', t:'The shell and the file system', min:25,
body:`<p>Most servers on the internet run <b>Linux</b>, and most security tools are run from its <b>command line</b>. A <b>shell</b> (usually <code>bash</code> or <code>zsh</code>) is a program that reads commands you type and runs them.</p>
<h3>The file system tree</h3>
<p>Everything starts at the root, <code>/</code>. Important folders: <code>/home/you</code> (your files, also written <code>~</code>), <code>/etc</code> (configuration), <code>/var/log</code> (logs), <code>/tmp</code> (temporary), <code>/bin</code> and <code>/usr/bin</code> (programs). <b>Absolute</b> paths start with <code>/</code>; <b>relative</b> paths start from where you are. <code>.</code> is "here" and <code>..</code> is "one folder up".</p>
<table class="stack"><thead><tr><th>Command</th><th>What it does</th></tr></thead><tbody>
<tr><td><code>pwd</code></td><td>print the folder you are in</td></tr>
<tr><td><code>ls -la</code></td><td>list files, including hidden ones, with details</td></tr>
<tr><td><code>cd /etc</code></td><td>change directory</td></tr>
<tr><td><code>cat file</code> / <code>less file</code></td><td>show a file / page through it</td></tr>
<tr><td><code>cp a b</code> / <code>mv a b</code> / <code>rm a</code></td><td>copy / move or rename / delete (no recycle bin!)</td></tr>
<tr><td><code>mkdir dir</code> / <code>touch f</code></td><td>make a folder / create an empty file</td></tr>
<tr><td><code>grep word file</code></td><td>print lines that contain word</td></tr>
<tr><td><code>find / -name "*.conf"</code></td><td>search for files</td></tr>
<tr><td><code>man ls</code></td><td>the manual for any command</td></tr>
</tbody></table>
<h3>Pipes and redirection</h3>
<p>Unix philosophy: small tools that each do one thing, joined together. <code>|</code> sends one command's output into the next: <code>cat access.log | grep 404 | wc -l</code> counts 404 errors. <code>&gt;</code> writes output to a file (overwriting) and <code>&gt;&gt;</code> appends.</p>
<p><b>Practise for real:</b> <a href="https://overthewire.org/wargames/bandit/" target="_blank" rel="noopener">OverTheWire Bandit</a> is a free, legal wargame where you SSH into a real Linux server and solve levels using these commands. Do it after this lesson. On Windows, install <b>WSL</b> to get a real Linux shell.</p>
<div class="sec"><b>Security angle</b><b>Command injection</b>: if a program builds a shell command from user input, like <code>"ping " + user_input</code>, an attacker can type <code>8.8.8.8; cat /etc/passwd</code> and the <code>;</code> starts a second command. Never pass user input to a shell; use APIs that take arguments as a list.</div>`,
quiz:[
 {q:'What does .. mean in a path?', o:['The current folder','The parent folder','The root','Hidden files'], a:1, why:'.. is one level up.'},
 {q:'What does cmd1 | cmd2 do?', o:['Runs cmd2 only if cmd1 fails','Feeds cmd1\'s output into cmd2\'s input','Runs both at the same time with no connection','Saves output to a file'], a:1, why:'The pipe connects output to input.'},
 {q:'Why is "ping " + user_input dangerous?', o:['It is slow','Characters like ; let attackers run extra commands','ping is illegal','It uses too much memory'], a:1, why:'That is command injection.'}
],
tasks:[{t:'Build your own grep', d:'Line 1 of input is a search word. Line 2 is a number n. Then n lines of text follow. Print only the lines that contain the search word, in order.', start:`pattern = input()
n = int(input())
`, tests:[{in:'error\n4\nok start\nerror: disk full\nall good\nanother error here', out:'error: disk full\nanother error here'},{in:'404\n3\nGET / 200\nGET /x 404\nGET /y 404', out:'GET /x 404\nGET /y 404'}], hint:'for _ in range(n): line = input(); if pattern in line: print(line)', sol:`pattern = input()
n = int(input())
for _ in range(n):
    line = input()
    if pattern in line:
        print(line)`}]
},

{id:'l-perm', m:'linux', t:'Users and permissions', min:25,
body:`<p>Linux is multi-user. Every file has an <b>owner</b>, a <b>group</b>, and permissions for three classes: <b>u</b>ser (owner), <b>g</b>roup, <b>o</b>thers.</p>
<pre class="plain">-rwxr-x---  1 ada  devs  4096  script.sh
 └┬┘└┬┘└┬┘
  u   g   o</pre>
<p><b>r</b> = read, <b>w</b> = write, <b>x</b> = execute (for folders: enter). <code>-</code> means not allowed.</p>
<h3>Octal notation</h3>
<p>Each class is 3 bits, so one octal digit: r = 4, w = 2, x = 1, added together. <code>rwx</code> = 7, <code>r-x</code> = 5, <code>r--</code> = 4, <code>---</code> = 0. So <code>rwxr-x---</code> = <b>750</b>. Common modes: <code>755</code> (programs), <code>644</code> (normal files), <code>600</code> (private keys).</p>
<p><code>chmod 750 script.sh</code> sets the mode. <code>chown ada:devs file</code> changes the owner and group.</p>
<h3>root and sudo</h3>
<p><b>root</b> (user id 0) can do anything. Admins work as normal users and use <code>sudo</code> to run one command as root, which is logged and requires their password.</p>
<div class="sec"><b>Security angle</b><b>Principle of least privilege</b>: give every user and program only the access it needs. Classic privilege-escalation findings: world-writable scripts that root runs, private keys readable by others (SSH refuses keys that are not 600), and <b>SUID</b> programs (which run as their owner, often root) with exploitable bugs. <code>find / -perm -4000</code> lists SUID files, a standard step in security audits.</div>`,
quiz:[
 {q:'What is r-x in octal?', o:['3','5','6','7'], a:1, why:'r(4) + x(1) = 5.'},
 {q:'Which mode suits a private SSH key?', o:['777','755','644','600'], a:3, why:'Only the owner should read or write it.'},
 {q:'The principle of least privilege means…', o:['Use root for everything','Give only the access that is needed','Never use passwords','Delete old users'], a:1, why:'Less access = less damage when something is compromised.'}
],
tasks:[{t:'Permission converter', d:'Read a 9-character permission string like <code>rwxr-x---</code> and print its octal form (<code>750</code>).', start:`perm = input()
`, tests:[{in:'rwxr-x---', out:'750'},{in:'rw-r--r--', out:'644'},{in:'rwxrwxrwx', out:'777'},{in:'rw-------', out:'600'}], hint:'Take 3 characters at a time (perm[0:3], perm[3:6], perm[6:9]). For each, add 4 if r, 2 if w, 1 if x.', sol:`perm = input()
digits = ""
for i in range(0, 9, 3):
    part = perm[i:i + 3]
    value = 0
    if part[0] == "r": value += 4
    if part[1] == "w": value += 2
    if part[2] == "x": value += 1
    digits += str(value)
print(digits)`}]
},

/* ===================== MODULE: SECURITY ===================== */
{id:'s-intro', m:'sec', t:'The security mindset, ethics and the law', min:20,
body:`<p>Engineers ask "how do I make this work?" Security people also ask "<b>how could this be made to fail, or be abused?</b>" That habit, looking at every input, assumption and trust boundary, is the security mindset.</p>
<h3>The CIA triad</h3>
<ul><li><b>Confidentiality:</b> only the right people can read data (encryption, access control).</li>
<li><b>Integrity:</b> data cannot be changed undetected (hashes, signatures).</li>
<li><b>Availability:</b> systems keep working (redundancy, DoS protection, backups).</li></ul>
<h3>Vocabulary</h3>
<ul><li><b>Asset:</b> something worth protecting. <b>Threat:</b> who or what could harm it.</li>
<li><b>Vulnerability:</b> a weakness. <b>Exploit:</b> a way to use that weakness. <b>Risk</b> ≈ likelihood × impact.</li>
<li><b>Attack surface:</b> every point where an attacker can interact with a system. Smaller is better.</li>
<li><b>Defence in depth:</b> several independent layers, so one failure is not fatal.</li>
<li><b>Threat modelling:</b> asking, before building, "what are we building, what can go wrong, what will we do about it?"</li></ul>
<h3>Ethics and law: read this twice</h3>
<p>Accessing a computer system without permission is a <b>crime</b> almost everywhere (for example the Computer Fraud and Abuse Act in the US and the Computer Misuse Act in the UK), even if you "just looked" or meant well. Professional penetration testers work only with a <b>written contract</b> defining exactly what they may test.</p>
<p>You never need to break the law to learn. Practise on <b>your own machines</b> and on platforms built for it: <a href="https://picoctf.org" target="_blank" rel="noopener">picoCTF</a>, <a href="https://overthewire.org" target="_blank" rel="noopener">OverTheWire</a>, <a href="https://portswigger.net/web-security" target="_blank" rel="noopener">PortSwigger Web Security Academy</a>, <a href="https://tryhackme.com" target="_blank" rel="noopener">TryHackMe</a>, <a href="https://www.hackthebox.com" target="_blank" rel="noopener">Hack The Box</a>. Found a real bug? Use the company's responsible disclosure or bug bounty program.</p>`,
quiz:[
 {q:'Ransomware that encrypts a company\'s files mainly attacks…', o:['Confidentiality','Integrity','Availability','None'], a:2, why:'The data becomes unusable: availability (often confidentiality too, when data is stolen first).'},
 {q:'A weakness in a system is called a…', o:['threat','vulnerability','asset','patch'], a:1, why:'Vulnerability = weakness; exploit = how it is used.'},
 {q:'You find a login page that seems vulnerable on a company website. What do you do?', o:['Test it to be sure','Report it through their disclosure or bug bounty program without exploiting it','Post it online','Sell it'], a:1, why:'Unauthorised testing is illegal; responsible disclosure is the professional route.'}
]},

{id:'s-pass', m:'sec', t:'Hashing and password security', min:30,
body:`<p>A <b>cryptographic hash function</b> turns any input into a fixed-size fingerprint. SHA-256 always gives 256 bits (64 hex characters). Its key properties:</p>
<ul><li><b>Deterministic:</b> the same input always gives the same hash.</li>
<li><b>One-way:</b> you cannot compute the input from the hash.</li>
<li><b>Avalanche effect:</b> changing one character changes the whole hash.</li>
<li><b>Collision-resistant:</b> finding two inputs with the same hash is practically impossible. (MD5 and SHA-1 are broken here, so do not use them for security.)</li></ul>
{{0}}
<h3>How passwords should be stored</h3>
<ol><li><b>Never in plain text.</b> Databases get stolen.</li>
<li><b>Not with a plain fast hash.</b> GPUs can compute billions of SHA-256 hashes per second, so short passwords fall quickly. Attackers also use <b>rainbow tables</b>: precomputed hashes of common passwords.</li>
<li><b>Add a salt:</b> a unique random value per user, stored next to the hash. The same password then gives different hashes, which makes precomputed tables useless.</li>
<li><b>Use a slow, purpose-built algorithm:</b> <b>Argon2id</b> (recommended), scrypt or bcrypt. They are deliberately expensive, so guessing is millions of times slower.</li></ol>
<h3>Password strength is maths</h3>
<p>Possible passwords = (characters available)<sup>length</sup>. 8 lowercase letters: 26⁸ ≈ 2×10¹¹, which a GPU can try in minutes against a fast hash. 16 characters from all 95 printable ones: 95¹⁶ ≈ 4×10³¹, which is out of reach. <b>Length beats complexity</b>, but only for <i>random</i> passwords: "Password123!" is in every attacker's wordlist. Use a password manager and turn on <b>multi-factor authentication</b>.</p>
<p>Try the password-strength and hash tools in the Cyber Lab.</p>`,
ex:[{lang:'py', code:`import hashlib, os

print(hashlib.sha256(b"hello").hexdigest())
print(hashlib.sha256(b"hellp").hexdigest())   # one letter changed: totally different

# The idea behind real password storage: a unique random SALT,
# then a deliberately SLOW hash (here: SHA-256 repeated 50,000 times).
# Production systems use Argon2id or bcrypt instead of this toy version.
password = b"correct horse battery staple"
salt = os.urandom(16)
key = salt + password
for _ in range(50_000):
    key = hashlib.sha256(key).digest()
print("salt:", salt.hex())
print("hash:", key.hex())`}],
quiz:[
 {q:'Why add a salt to password hashes?', o:['It makes hashing faster','Identical passwords get different hashes, defeating precomputed tables','It encrypts the password','It is required by HTTP'], a:1, why:'Unique salts make rainbow tables and mass cracking far harder.'},
 {q:'Which is best for storing passwords?', o:['MD5','Plain SHA-256','Argon2id','Base64'], a:2, why:'A slow, salted, memory-hard function designed for passwords.'},
 {q:'Can you reverse a SHA-256 hash to get the input?', o:['Yes, with the right key','No, it is one-way; attackers can only guess inputs and compare','Yes, with base64','Only for short inputs, by decryption'], a:1, why:'Hashing is not encryption. Cracking = guessing.'}
],
tasks:[{t:'SHA-256 fingerprint', d:'Read a line of text and print its SHA-256 hash in hex.', start:`import hashlib
text = input()
`, tests:[{in:'hello', out:'2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824'},{in:'abc', out:'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad'}], hint:'Hash functions need bytes: text.encode("utf-8"). Then .hexdigest().', sol:`import hashlib
text = input()
print(hashlib.sha256(text.encode("utf-8")).hexdigest())`}]
},

{id:'s-crypto', m:'sec', t:'Encryption: from Caesar to TLS', min:35,
body:`<p>Three things people constantly mix up:</p>
<ul><li><b>Encoding</b> (Base64, hex, URL encoding) only changes the format. Anyone can reverse it. <b>It is not security.</b></li>
<li><b>Hashing</b> is a one-way fingerprint (last lesson).</li>
<li><b>Encryption</b> scrambles data so only someone with the <b>key</b> can unscramble it.</li></ul>
<h3>Classical ciphers and why they fail</h3>
<p>The <b>Caesar cipher</b> shifts each letter by a fixed amount. There are only 25 possible keys, so try them all (brute force). Even ciphers with huge key spaces fall to <b>frequency analysis</b>: in English, E, T and A are most common, and those patterns survive simple substitution.</p>
<p><b>Kerckhoffs's principle:</b> a system must stay secure even if everything except the key is public. Secret algorithms are not security.</p>
<h3>XOR and the one-time pad</h3>
<p>XOR each bit of the message with a key bit; XOR again with the same key to decrypt. With a truly random key as long as the message, used <b>once</b>, this is mathematically unbreakable. Reusing the key breaks it instantly.</p>
<h3>Modern encryption</h3>
<ul><li><b>Symmetric</b> (one shared key): <b>AES</b> with 128- or 256-bit keys, or ChaCha20. Very fast; protects disks, Wi-Fi and TLS traffic. Use authenticated modes like AES-GCM, which also detect tampering.</li>
<li><b>Asymmetric</b> (key pair): a <b>public key</b> anyone can use to encrypt to you, and a <b>private key</b> only you hold to decrypt. RSA and elliptic-curve cryptography (ECC). Slower, but it solves the problem of sharing keys with strangers.</li>
<li><b>Key exchange</b> (Diffie–Hellman, ECDHE): two parties create a shared secret over a public channel without ever sending it.</li>
<li><b>Digital signatures:</b> sign with a private key, and anyone can verify with the public key. That proves who sent it and that it was not altered.</li></ul>
<p><b>TLS combines all of these:</b> certificates and signatures prove identity, ECDHE agrees on keys, AES-GCM or ChaCha20 encrypts the data.</p>
{{0}}
<div class="deep"><b>Finest detail</b>Large quantum computers could break RSA and ECC (Shor's algorithm). The world is migrating to <b>post-quantum cryptography</b>: NIST standardised ML-KEM (Kyber) and ML-DSA (Dilithium) in 2024, and major browsers already use hybrid post-quantum key exchange.</div>
<div class="sec"><b>Golden rule</b>Never invent your own cryptography for real use. Use well-reviewed libraries. Most real-world breaks come from misusing good crypto (reused keys, weak randomness, missing authentication), not from breaking AES.</div>`,
ex:[{lang:'py', code:`import base64

secret = "attack at dawn"
encoded = base64.b64encode(secret.encode()).decode()
print("Base64 (NOT encryption):", encoded)
print("Anyone can decode it:", base64.b64decode(encoded).decode())

# XOR cipher: the same operation encrypts and decrypts
key = b"K3y!"
data = secret.encode()
cipher = bytes(b ^ key[i % len(key)] for i, b in enumerate(data))
print("XOR encrypted:", cipher.hex())
plain = bytes(b ^ key[i % len(key)] for i, b in enumerate(cipher))
print("XOR decrypted:", plain.decode())`}],
quiz:[
 {q:'Base64 is…', o:['strong encryption','a hash','an encoding anyone can reverse','a key exchange'], a:2, why:'Encoding only changes the format; it provides no secrecy.'},
 {q:'In public-key crypto, what do you share openly?', o:['The private key','The public key','Both','Neither'], a:1, why:'The private key never leaves you.'},
 {q:'Kerckhoffs\'s principle says security should depend only on…', o:['secret algorithms','the key','the programming language','obscurity'], a:1, why:'Assume the attacker knows the algorithm.'}
],
tasks:[{t:'Caesar cipher', d:'Write <code>caesar(text, shift)</code> that shifts letters a–z and A–Z by <code>shift</code> (wrapping around and keeping case) and leaves every other character unchanged. A negative shift decrypts.', start:`def caesar(text, shift):
    result = ""
    for ch in text:
        result += ch   # change this
    return result

print(caesar("Hello, World!", 3))
`, check:`assert caesar("abc", 1) == "bcd", f"got {caesar('abc', 1)}"
assert caesar("xyz", 3) == "abc", "must wrap around z -> a"
assert caesar("Hello, World!", 13) == "Uryyb, Jbeyq!", "keep case and punctuation"
assert caesar(caesar("Secret Msg 42", 7), -7) == "Secret Msg 42", "negative shift must decrypt"
assert caesar("ABC", 26) == "ABC", "a shift of 26 is a full circle"`, hint:'For a lowercase ch: chr((ord(ch) - ord("a") + shift) % 26 + ord("a")). Do the same with "A" for uppercase.', sol:`def caesar(text, shift):
    result = ""
    for ch in text:
        if "a" <= ch <= "z":
            result += chr((ord(ch) - ord("a") + shift) % 26 + ord("a"))
        elif "A" <= ch <= "Z":
            result += chr((ord(ch) - ord("A") + shift) % 26 + ord("A"))
        else:
            result += ch
    return result

print(caesar("Hello, World!", 3))`}]
},

{id:'s-web', m:'sec', t:'Web security: the OWASP Top 10 (2025)', min:30,
body:`<p><a href="https://owasp.org/Top10/2025/" target="_blank" rel="noopener">OWASP</a> (the Open Worldwide Application Security Project) publishes the industry's standard list of the most critical web application risks. The 2025 edition:</p>
<table class="stack"><thead><tr><th>#</th><th>Risk</th><th>What it means, with an example</th></tr></thead><tbody>
<tr><td>A01</td><td>Broken Access Control</td><td>Users can do or see things they should not. Changing <code>/invoice?id=1001</code> to <code>1002</code> shows someone else's invoice (IDOR). Now also includes SSRF.</td></tr>
<tr><td>A02</td><td>Security Misconfiguration</td><td>Default passwords, debug mode in production, open cloud storage buckets, verbose error pages.</td></tr>
<tr><td>A03</td><td>Software Supply Chain Failures</td><td>Vulnerable, outdated or malicious dependencies and build tools, such as a hijacked npm package.</td></tr>
<tr><td>A04</td><td>Cryptographic Failures</td><td>Sensitive data unencrypted, weak algorithms (MD5 passwords), hard-coded keys.</td></tr>
<tr><td>A05</td><td>Injection</td><td>Untrusted input becomes code: SQL injection, command injection, XSS.</td></tr>
<tr><td>A06</td><td>Insecure Design</td><td>The flaw is in the plan itself, e.g. a password reset that relies on easily-guessed questions.</td></tr>
<tr><td>A07</td><td>Authentication Failures</td><td>Weak login: no rate limiting, credential stuffing, broken session handling, no MFA.</td></tr>
<tr><td>A08</td><td>Software or Data Integrity Failures</td><td>Trusting updates, plugins or serialized data without verifying where they came from.</td></tr>
<tr><td>A09</td><td>Security Logging &amp; Alerting Failures</td><td>Attacks happen and nobody notices, because nothing is logged or nobody is alerted.</td></tr>
<tr><td>A10</td><td>Mishandling of Exceptional Conditions</td><td>Bad error handling: failing open, leaking stack traces, crashing on unexpected input.</td></tr>
</tbody></table>
<p>The next lessons go hands-on with the most famous ones: <b>injection</b> (SQL and XSS) and <b>access control</b>. To go much deeper, the free <a href="https://portswigger.net/web-security" target="_blank" rel="noopener">PortSwigger Web Security Academy</a> has hundreds of legal labs for each category.</p>
<div class="deep"><b>Finest detail</b>Most of the Top 10 come from two root causes: <b>trusting input</b> (injection, integrity) and <b>missing checks on the server</b> (access control, authentication). Client-side checks in JavaScript are for convenience only; attackers can skip the browser entirely and send raw HTTP requests.</div>`,
quiz:[
 {q:'What is #1 in the OWASP Top 10:2025?', o:['Injection','Broken Access Control','Cryptographic Failures','Security Misconfiguration'], a:1, why:'Broken Access Control has stayed at #1 since 2021.'},
 {q:'Changing ?id=1001 to ?id=1002 shows another user\'s data. This is…', o:['Injection','Broken access control (IDOR)','A cryptographic failure','Logging failure'], a:1, why:'An Insecure Direct Object Reference: the server never checked ownership.'},
 {q:'Why are JavaScript-only validation checks not security?', o:['JavaScript is slow','Attackers can send requests directly, skipping the browser','Browsers ignore JavaScript','They are encrypted'], a:1, why:'Every security check must be enforced on the server.'}
]},

{id:'s-sqli', m:'sec', t:'SQL injection: a live lab', min:35,
body:`<p>Most applications store data in a <b>SQL database</b>. SQL is a language for asking questions about tables:</p>
<pre class="plain">SELECT * FROM users WHERE name = 'ada' AND password = 'secret'</pre>
<h3>The bug</h3>
<p>If a program builds that query by <b>gluing user input into the string</b>, the input can change the query's <i>structure</i>. Type this as the password:</p>
<pre class="plain">' OR '1'='1</pre>
<p>The query becomes <code>... AND password = '' OR '1'='1'</code>. Since <code>AND</code> is evaluated before <code>OR</code> and <code>'1'='1'</code> is always true, every row matches and the login succeeds without the password. Run the lab below (it is a real SQLite database inside your browser):</p>
{{0}}
<p>Real-world SQL injection has dumped entire databases (millions of passwords and card numbers), deleted data, and sometimes led to full server takeover. It has been well understood for over 25 years and still appears regularly.</p>
<h3>The fix: parameterised queries</h3>
<p>Send the query <b>structure</b> and the <b>data</b> separately, using placeholders (<code>?</code>). The database then treats input purely as a value and never as SQL, whatever characters it contains.</p>
<pre class="plain">db.execute("SELECT * FROM users WHERE name = ? AND password = ?", (name, password))</pre>
<p>Extra layers (defence in depth): give the app's database account only the permissions it needs, validate input formats, and never show raw database errors to users.</p>
<div class="deep"><b>Finest detail</b>Attackers use <code>--</code> to comment out the rest of a query, <code>UNION SELECT</code> to pull data from other tables, and <b>blind</b> techniques (asking true/false questions, or measuring response time with sleep functions) when no output is shown. "Escaping quotes" by hand is fragile; parameterisation is the real answer.</div>`,
ex:[{lang:'py', code:`import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE users (name TEXT, password TEXT)")
db.execute("INSERT INTO users VALUES ('admin', 's3cret')")   # plain text only for the demo!

def vulnerable_login(name, password):
    query = "SELECT * FROM users WHERE name = '" + name + "' AND password = '" + password + "'"
    print("  SQL:", query)
    return db.execute(query).fetchone() is not None

print("Wrong password ->", vulnerable_login("admin", "guess"))
print("Injection     ->", vulnerable_login("admin", "' OR '1'='1"))
print("Comment trick ->", vulnerable_login("admin' --", "anything"))`}],
quiz:[
 {q:'What is the root cause of SQL injection?', o:['Weak passwords','User input is mixed into the query text, changing its structure','Slow databases','Missing HTTPS'], a:1, why:'Data is treated as code.'},
 {q:'What is the correct fix?', o:['Remove all quotes from input','Parameterised queries (placeholders)','Hide the login page','Use a longer password'], a:1, why:'Placeholders keep data and code separate.'},
 {q:'What does -- do in SQL?', o:['Subtracts','Starts a comment, ignoring the rest of the query','Deletes a table','Nothing'], a:1, why:'Attackers use it to cut off the password check.'}
],
tasks:[{t:'Patch the login', d:'This login is vulnerable. Fix <code>login()</code> using a parameterised query so injection attempts fail but the real password still works.', start:`import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE users (name TEXT, password TEXT)")
db.execute("INSERT INTO users VALUES ('admin', 's3cret')")

def login(name, password):
    query = "SELECT * FROM users WHERE name = '" + name + "' AND password = '" + password + "'"
    return db.execute(query).fetchone() is not None

print(login("admin", "' OR '1'='1"))
`, check:`assert login("admin", "s3cret") is True, "the real password must still work"
assert login("admin", "wrong") is False, "a wrong password must fail"
assert login("admin", "' OR '1'='1") is False, "injection in password must fail"
assert login("admin' --", "x") is False, "comment injection must fail"
assert login("' OR 1=1 --", "x") is False, "injection in name must fail"`, hint:'Replace the string building with: db.execute("SELECT * FROM users WHERE name = ? AND password = ?", (name, password))', sol:`import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE users (name TEXT, password TEXT)")
db.execute("INSERT INTO users VALUES ('admin', 's3cret')")

def login(name, password):
    row = db.execute(
        "SELECT * FROM users WHERE name = ? AND password = ?",
        (name, password),
    ).fetchone()
    return row is not None

print(login("admin", "' OR '1'='1"))`}]
},

{id:'s-xss', m:'sec', t:'Cross-site scripting (XSS)', min:30,
body:`<p><b>XSS</b> is injection into a web page: an attacker gets their own JavaScript to run in <i>other users'</i> browsers, on your site. That script can then act as the victim: read their data, change their settings, steal session tokens, or show fake login forms.</p>
<h3>Three types</h3>
<ul><li><b>Stored:</b> the payload is saved (in a comment, a profile, a product review) and served to everyone who views it. The most dangerous.</li>
<li><b>Reflected:</b> the payload is in a link (<code>?search=&lt;script&gt;…</code>) and the page echoes it back. The victim has to click the link.</li>
<li><b>DOM-based:</b> the page's own JavaScript takes data from the URL or input and writes it into the page unsafely.</li></ul>
<h3>See it happen</h3>
<p>This example runs in the <b>Web</b> mode of the workspace, in a sandbox. Click <b>Unsafe</b>, then <b>Safe</b>:</p>
{{0}}
<p><code>innerHTML</code> treats text as HTML, so the <code>&lt;img onerror=…&gt;</code> tag is created and its script runs. <code>textContent</code> treats it as plain text, so it is shown, never executed.</p>
<h3>Defences</h3>
<ol><li><b>Output encoding:</b> escape <code>&amp; &lt; &gt; " '</code> when putting data into HTML. Use the right escaping for each context (HTML, attribute, URL, JavaScript).</li>
<li>Use safe APIs (<code>textContent</code>) and frameworks that escape by default (React, Vue, Jinja2).</li>
<li><b>Content Security Policy</b> (CSP) headers that block inline and unknown scripts. This very website runs under a CSP.</li>
<li><b>HttpOnly</b> cookies, so scripts cannot read session cookies.</li></ol>
<div class="deep"><b>Finest detail</b>Escaping order matters: replace <code>&amp;</code> <b>first</b>. Otherwise the <code>&amp;</code> inside the <code>&amp;lt;</code> you just produced gets escaped again (double encoding).</div>`,
ex:[{lang:'html', code:`<input id="msg" style="width:100%" value="<img src=x onerror=&quot;document.body.style.background='crimson';document.getElementById('out').insertAdjacentText('afterend',' Injected script ran!')&quot;>">
<p>
  <button onclick="document.getElementById('out').innerHTML = document.getElementById('msg').value">Unsafe (innerHTML)</button>
  <button onclick="document.getElementById('out').textContent = document.getElementById('msg').value">Safe (textContent)</button>
</p>
<div id="out" style="padding:8px;border:1px solid #999">output appears here</div>`}],
quiz:[
 {q:'Which XSS type is saved on the server and hits every viewer?', o:['Reflected','Stored','DOM-based','Blind'], a:1, why:'Stored XSS persists in the database.'},
 {q:'Which is safe for showing user text in a page?', o:['element.innerHTML = text','element.textContent = text','document.write(text)','eval(text)'], a:1, why:'textContent never parses HTML.'},
 {q:'Which character must be escaped first?', o:['<','>','&','"'], a:2, why:'Otherwise you double-encode the entities you just created.'}
],
tasks:[{t:'Write an HTML escaper', d:'Write <code>escape_html(s)</code> that replaces <code>&amp;</code> → <code>&amp;amp;</code>, <code>&lt;</code> → <code>&amp;lt;</code>, <code>&gt;</code> → <code>&amp;gt;</code>, <code>"</code> → <code>&amp;quot;</code> and <code>\'</code> → <code>&amp;#x27;</code>. Do not use the html module.', start:`def escape_html(s):
    # your code here
    return s
`, check:`assert escape_html("hi") == "hi"
assert escape_html("<script>") == "&lt;script&gt;", f"got {escape_html('<script>')}"
assert escape_html("a & b") == "a &amp; b"
assert escape_html("&lt;") == "&amp;lt;", "escape & first, and only once"
assert escape_html('say "hi"') == "say &quot;hi&quot;"
assert escape_html("it's") == "it&#x27;s"
assert escape_html('<img src=x onerror="alert(1)">') == "&lt;img src=x onerror=&quot;alert(1)&quot;&gt;"`, hint:'Chain .replace() calls, starting with s.replace("&", "&amp;").', sol:`def escape_html(s):
    s = s.replace("&", "&amp;")
    s = s.replace("<", "&lt;")
    s = s.replace(">", "&gt;")
    s = s.replace('"', "&quot;")
    s = s.replace("'", "&#x27;")
    return s`}]
},

{id:'s-auth', m:'sec', t:'Authentication, sessions and access control', min:30,
body:`<p>Two different questions, constantly confused:</p>
<ul><li><b>Authentication (authn):</b> <i>who are you?</i> Passwords, keys, biometrics, MFA.</li>
<li><b>Authorization (authz):</b> <i>what are you allowed to do?</i> Permissions and roles.</li></ul>
<h3>Sessions</h3>
<p>HTTP is stateless, so after login the server gives the browser a <b>session token</b>, a long random value usually stored in a cookie. Whoever holds that token <i>is</i> you, as far as the server knows. Protect it:</p>
<ul><li><code>Secure</code>: only sent over HTTPS. <code>HttpOnly</code>: JavaScript cannot read it (limits XSS damage). <code>SameSite=Lax/Strict</code>: not sent on cross-site requests (limits CSRF).</li>
<li>Generate tokens with a cryptographically secure random generator, issue a new one at login, and expire it.</li></ul>
<p><b>JWTs</b> (JSON Web Tokens) are signed tokens that carry claims. Common mistakes: accepting the <code>none</code> algorithm, weak signing secrets, storing them where XSS can read them.</p>
<h3>Multi-factor authentication</h3>
<p>Combine something you <b>know</b> (password), <b>have</b> (phone, security key) and <b>are</b> (fingerprint). <b>Passkeys and FIDO2</b> security keys resist phishing because they are bound to the real website's domain; SMS codes are the weakest form of MFA.</p>
<h3>Access control done right</h3>
{{0}}
<ul><li><b>Check on the server, on every request</b>: does <i>this</i> user own <i>this</i> object?</li>
<li><b>Deny by default</b>, then allow specific roles and actions.</li>
<li><b>Rate-limit</b> logins to stop brute force and <b>credential stuffing</b> (trying passwords leaked from other sites).</li>
<li>Log authentication events, so attacks get noticed (OWASP A09).</li></ul>`,
ex:[{lang:'py', code:`invoices = {
    1001: {"owner": "ada", "amount": 250},
    1002: {"owner": "alan", "amount": 990},
}

def get_invoice_vulnerable(user, invoice_id):
    return invoices.get(invoice_id)          # never checks who is asking!

def get_invoice_secure(user, invoice_id):
    inv = invoices.get(invoice_id)
    if inv is None or inv["owner"] != user["name"]:
        return None                           # deny by default; don't reveal it exists
    return inv

ada = {"name": "ada", "role": "user"}
print("vulnerable:", get_invoice_vulnerable(ada, 1002))   # Alan's invoice leaks
print("secure:    ", get_invoice_secure(ada, 1002))`}],
quiz:[
 {q:'Authorization answers…', o:['who are you?','what are you allowed to do?','is the connection encrypted?','what is your IP?'], a:1, why:'Authn = identity; authz = permissions.'},
 {q:'What does the HttpOnly cookie flag do?', o:['Forces HTTPS','Stops JavaScript from reading the cookie','Makes it expire','Encrypts the cookie'], a:1, why:'Even if XSS happens, the session cookie cannot be read by script.'},
 {q:'Which MFA method resists phishing best?', o:['SMS codes','Email codes','Security questions','Passkeys / FIDO2 keys'], a:3, why:'They are cryptographically bound to the real domain.'}
],
tasks:[{t:'Role-based access check', d:'Write <code>can_view(user, invoice)</code>. Return True if the user\'s <code>role</code> is <code>"admin"</code>, or if <code>invoice["owner"]</code> equals <code>user["name"]</code>. Otherwise return False. Missing keys must <b>deny</b>, never crash.', start:`def can_view(user, invoice):
    return True   # insecure default: fix me
`, check:`ada = {"name": "ada", "role": "user"}
root = {"name": "root", "role": "admin"}
inv = {"owner": "ada", "amount": 10}
other = {"owner": "alan", "amount": 99}
assert can_view(ada, inv) is True, "owners can view"
assert can_view(ada, other) is False, "non-owners must be denied"
assert can_view(root, other) is True, "admins can view"
assert can_view({}, inv) is False, "a user with no name must be denied"
assert can_view(ada, {}) is False, "an invoice with no owner must be denied"`, hint:'Use .get(): user.get("role") == "admin", and invoice.get("owner") is not None and invoice.get("owner") == user.get("name").', sol:`def can_view(user, invoice):
    if user.get("role") == "admin":
        return True
    owner = invoice.get("owner")
    return owner is not None and owner == user.get("name")`}]
},

{id:'s-next', m:'sec', t:'Your path to expert', min:15,
body:`<p>You have reached the edge of this map, but not the edge of the territory. Here is how professionals keep climbing.</p>
<h3>A secure coding checklist</h3>
<ol><li>Treat all input as untrusted: validate it, and parameterise or encode it wherever it goes.</li>
<li>Enforce every permission check on the server, and deny by default.</li>
<li>Never store passwords except with Argon2id, bcrypt or scrypt, with salts.</li>
<li>Use HTTPS everywhere, with Secure, HttpOnly and SameSite cookies.</li>
<li>Keep dependencies few, pinned and updated.</li>
<li>Fail safe, log security events, and never show internals in error messages.</li>
<li>Keep secrets (keys, passwords) out of source code.</li></ol>
<h3>Next steps, in order</h3>
<table class="stack"><thead><tr><th>Stage</th><th>Do this</th></tr></thead><tbody>
<tr><td>1. Programming depth</td><td><a href="https://cs50.harvard.edu/x/" target="_blank" rel="noopener">Harvard CS50x</a> (free), all problem sets including C</td></tr>
<tr><td>2. The machine</td><td><a href="https://www.nand2tetris.org" target="_blank" rel="noopener">Nand2Tetris</a>: build a computer from NAND gates</td></tr>
<tr><td>3. Linux</td><td><a href="https://overthewire.org/wargames/bandit/" target="_blank" rel="noopener">OverTheWire Bandit</a>, every level</td></tr>
<tr><td>4. Web security</td><td><a href="https://portswigger.net/web-security" target="_blank" rel="noopener">PortSwigger Web Security Academy</a> labs</td></tr>
<tr><td>5. CTFs</td><td><a href="https://picoctf.org" target="_blank" rel="noopener">picoCTF</a> (beginner-friendly), then <a href="https://tryhackme.com" target="_blank" rel="noopener">TryHackMe</a> and <a href="https://www.hackthebox.com" target="_blank" rel="noopener">Hack The Box</a></td></tr>
<tr><td>6. Full CS degree</td><td><a href="https://github.com/ossu/computer-science" target="_blank" rel="noopener">OSSU Computer Science</a>: a complete, free university-level curriculum</td></tr>
<tr><td>7. Specialise</td><td>Reverse engineering, exploit development, cloud security, cryptography, malware analysis, AI security… go deep in one or two</td></tr>
</tbody></table>
<p><b>Habits that make experts:</b> build projects of your own, read other people's code, write up what you learn, and play CTFs regularly. Above all, stay consistent: an hour every day for two years beats ten hours once a month, every time.</p>`,
quiz:[
 {q:'What is the single most important habit for reaching expert level?', o:['Buying courses','Consistent daily practice with real projects','Memorising commands','Using the newest tools'], a:1, why:'Consistency and building things compound over time.'},
 {q:'Where do you legally practise attacking web apps?', o:['Any website','Your school\'s system','PortSwigger Web Security Academy and similar labs','Government sites'], a:2, why:'Use platforms built and authorised for practice.'}
]}
]
};
