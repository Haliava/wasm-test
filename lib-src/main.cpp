#include <emscripten.h>
#include <cstdlib>
#include <cstring>
#include <string>

extern "C"  {

EMSCRIPTEN_KEEPALIVE
int simple_sum(int a, int b) {
  return a + b;
}

EMSCRIPTEN_KEEPALIVE
char* concatenate(std::string a, std::string b) {
  char* result = (char*) malloc(a.length() + b.length() + 1);
  strcpy(result, a.c_str());
  strcat(result, b.c_str());
  return result;
}

EMSCRIPTEN_KEEPALIVE
void free_memory(void* ptr) {
  delete[] static_cast<char*>(ptr);
}

}
